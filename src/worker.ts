import { getAuthenticatedUser } from './server/auth';
import {
    handleLogin,
    handleLogout,
    handlePasswordUpdate,
    handleProfileDelete,
    handleProfileUpdate,
} from './server/authHandlers';
import {
    handleCreateEvent,
    handleCreateExternal,
    handleCreateFunding,
    handleCreateJob,
    handleCreateMentor,
    handleCreateNews,
    handleCreatePartner,
    handleCreateStartup,
    handleDeleteByTable,
    handleUpdateEvent,
    handleUpdateExternal,
    handleUpdateFunding,
    handleUpdateJob,
    handleUpdateMentor,
    handleUpdateNews,
    handleUpdatePartner,
    handleUpdateSiteContents,
    handleUpdateStartup,
} from './server/cmsHandlers';
import { handleMediaDelete, handleMediaUpload, handleServeUpload } from './server/mediaHandlers';
import { REDIRECT_ROUTES, resolvePageData } from './server/pageData';
import { Env, HandlerContext } from './server/types';

function parseResourceId(pathname: string, prefix: string): number | null {
    if (!pathname.startsWith(prefix)) return null;
    const tail = pathname.slice(prefix.length);
    if (!tail || tail.includes('/')) return null;
    const id = Number(tail);
    return Number.isInteger(id) && id > 0 ? id : null;
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        const url = new URL(request.url);
        const method = request.method.toUpperCase();
        const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname;

        const user = await getAuthenticatedUser(request, env);
        const ctx: HandlerContext = { request, env, user };

        if (method === 'GET') {
            if (REDIRECT_ROUTES[pathname]) {
                return Response.redirect(new URL(REDIRECT_ROUTES[pathname], url.origin).toString(), 302);
            }

            if (pathname === '/api/page-data') {
                const targetPath = url.searchParams.get('path') || '/';
                const resolved = await resolvePageData(env, user, targetPath);
                return Response.json(
                    resolved.redirect
                        ? {
                              redirect: resolved.redirect,
                              component: resolved.component,
                              props: resolved.props,
                              url: resolved.url,
                          }
                        : {
                              component: resolved.component,
                              props: resolved.props,
                              url: resolved.url,
                          },
                    {
                        status: resolved.status || 200,
                        headers: { 'Cache-Control': 'no-store' },
                    }
                );
            }

            if (pathname.startsWith('/uploads/')) {
                const filename = decodeURIComponent(pathname.slice('/uploads/'.length));
                return handleServeUpload(request, env, filename);
            }

            if ((pathname === '/dashboard' || pathname === '/profile') && (!user || !user.is_admin)) {
                return Response.redirect(new URL('/login', url.origin).toString(), 302);
            }

            if (pathname === '/login' && user?.is_admin) {
                return Response.redirect(new URL('/dashboard', url.origin).toString(), 302);
            }

            return env.ASSETS.fetch(request);
        }

        // Auth & Profile mutations
        if (method === 'POST' && pathname === '/login') return handleLogin(ctx);
        if (method === 'POST' && pathname === '/logout') return handleLogout(ctx);
        if (method === 'PATCH' && pathname === '/profile') return handleProfileUpdate(ctx);
        if (method === 'DELETE' && pathname === '/profile') return handleProfileDelete(ctx);
        if (method === 'PUT' && pathname === '/password') return handlePasswordUpdate(ctx);

        // Media mutations
        if (method === 'POST' && pathname === '/media/upload') return handleMediaUpload(ctx);
        if (method === 'POST' && pathname === '/media/delete') return handleMediaDelete(ctx);

        // Site contents CMS
        if (method === 'POST' && pathname === '/site-contents') return handleUpdateSiteContents(ctx);

        // Collection CREATE routes
        if (method === 'POST') {
            if (pathname === '/startups') return handleCreateStartup(ctx);
            if (pathname === '/events') return handleCreateEvent(ctx);
            if (pathname === '/news') return handleCreateNews(ctx);
            if (pathname === '/mentors') return handleCreateMentor(ctx);
            if (pathname === '/partners') return handleCreatePartner(ctx);
            if (pathname === '/funding-opportunities') return handleCreateFunding(ctx);
            if (pathname === '/external-opportunities') return handleCreateExternal(ctx);
            if (pathname === '/job-openings') return handleCreateJob(ctx);
        }

        // Item UPDATE / DELETE routes
        const resources: Array<{
            prefix: string;
            table: string;
            label: string;
            update: (c: HandlerContext) => Promise<Response>;
        }> = [
            { prefix: '/startups/', table: 'startups', label: 'Startup', update: handleUpdateStartup },
            { prefix: '/events/', table: 'events', label: 'Event', update: handleUpdateEvent },
            { prefix: '/news/', table: 'news', label: 'News article', update: handleUpdateNews },
            { prefix: '/mentors/', table: 'mentors', label: 'Mentor', update: handleUpdateMentor },
            { prefix: '/partners/', table: 'partners', label: 'Partner', update: handleUpdatePartner },
            {
                prefix: '/funding-opportunities/',
                table: 'funding_opportunities',
                label: 'Funding opportunity',
                update: handleUpdateFunding,
            },
            {
                prefix: '/external-opportunities/',
                table: 'external_opportunities',
                label: 'External opportunity',
                update: handleUpdateExternal,
            },
            { prefix: '/job-openings/', table: 'job_openings', label: 'Job opening', update: handleUpdateJob },
        ];

        for (const res of resources) {
            const id = parseResourceId(pathname, res.prefix);
            if (id !== null) {
                const itemCtx = { ...ctx, id };
                if (method === 'PUT') return res.update(itemCtx);
                if (method === 'DELETE') return handleDeleteByTable(itemCtx, res.table, res.label);
            }
        }

        return env.ASSETS.fetch(request);
    },
};
