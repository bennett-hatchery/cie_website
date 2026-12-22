import { getAuthenticatedUser } from './lib/auth';
import { REDIRECT_ROUTES } from './lib/pageData';
import { Env, PagesContextData } from './lib/types';

export const onRequest: PagesFunction<Env, any, PagesContextData> = async (context) => {
    const url = new URL(context.request.url);
    const normalizedPath = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname;

    // Handle legacy route redirects cleanly on GET navigation
    if (context.request.method === 'GET' && REDIRECT_ROUTES[normalizedPath]) {
        const target = REDIRECT_ROUTES[normalizedPath];
        return Response.redirect(new URL(target, url.origin).toString(), 302);
    }

    const user = await getAuthenticatedUser(context.request, context.env);
    context.data.user = user;

    // Protect admin HTML entrypoints on direct browser navigation
    if (context.request.method === 'GET' && (normalizedPath === '/dashboard' || normalizedPath === '/profile')) {
        if (!user || !user.is_admin) {
            return Response.redirect(new URL('/login', url.origin).toString(), 302);
        }
    }

    if (context.request.method === 'GET' && normalizedPath === '/login' && user?.is_admin) {
        return Response.redirect(new URL('/dashboard', url.origin).toString(), 302);
    }

    return context.next();
};
