import { buildLogoutCookie } from './lib/auth';
import { Env, PagesContextData } from './lib/types';

export const onRequestPost: PagesFunction<Env, any, PagesContextData> = async (context) => {
    return Response.json(
        { success: true, redirect: '/' },
        {
            status: 200,
            headers: {
                'Set-Cookie': buildLogoutCookie(context.request.url),
                'Cache-Control': 'no-store',
            },
        }
    );
};
