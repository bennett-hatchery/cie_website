import { resolvePageData } from '../lib/pageData';
import { Env, PagesContextData } from '../lib/types';

export const onRequestGet: PagesFunction<Env, any, PagesContextData> = async (context) => {
    const url = new URL(context.request.url);
    const targetPath = url.searchParams.get('path') || '/';
    const resolved = await resolvePageData(context.env, context.data.user, targetPath);

    if (resolved.redirect) {
        return Response.json(
            { redirect: resolved.redirect, component: resolved.component, props: resolved.props, url: resolved.url },
            {
                status: resolved.status || 200,
                headers: { 'Cache-Control': 'no-store' },
            }
        );
    }

    return Response.json(
        {
            component: resolved.component,
            props: resolved.props,
            url: resolved.url,
        },
        {
            status: resolved.status || 200,
            headers: { 'Cache-Control': 'no-store' },
        }
    );
};
