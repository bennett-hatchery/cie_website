import '../css/app.css';
import './bootstrap';

import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { InertiaAdapterProvider, PageState } from './lib/inertiaAdapter';

const pages = import.meta.glob('./Pages/**/*.tsx');

function PageRenderer({ page }: { page: PageState }) {
    const [Component, setComponent] = useState<React.ComponentType<any> | null>(null);

    useEffect(() => {
        let cancelled = false;
        const key = `./Pages/${page.component}.tsx`;
        const loader = pages[key] || pages['./Pages/Welcome.tsx'];
        if (!loader) return;

        loader().then((mod: any) => {
            if (!cancelled) {
                setComponent(() => mod.default);
            }
        });

        return () => {
            cancelled = true;
        };
    }, [page.component]);

    if (!Component) {
        return null;
    }

    return <Component {...page.props} />;
}

async function bootstrap() {
    const rootEl = document.getElementById('app');
    if (!rootEl) return;

    const currentPath = `${window.location.pathname}${window.location.search}`;
    let initialPage: PageState = {
        component: 'Welcome',
        props: {},
        url: currentPath,
    };

    try {
        const resp = await fetch(`/api/page-data?path=${encodeURIComponent(currentPath)}`, {
            headers: { Accept: 'application/json' },
            credentials: 'same-origin',
        });
        const data = (await resp.json()) as PageState & { redirect?: string };
        if (data.redirect) {
            window.history.replaceState(null, '', data.redirect);
            const redirResp = await fetch(
                `/api/page-data?path=${encodeURIComponent(data.redirect)}`,
                { headers: { Accept: 'application/json' }, credentials: 'same-origin' }
            );
            const redirData = (await redirResp.json()) as PageState;
            initialPage = {
                component: redirData.component || 'Welcome',
                props: redirData.props || {},
                url: data.redirect,
            };
        } else {
            initialPage = {
                component: data.component || 'Welcome',
                props: data.props || {},
                url: currentPath,
            };
        }
    } catch (err) {
        console.error('Failed to load initial page data:', err);
    }

    createRoot(rootEl).render(
        <InertiaAdapterProvider initialPage={initialPage}>
            {(page) => <PageRenderer page={page} />}
        </InertiaAdapterProvider>
    );
}

bootstrap();
