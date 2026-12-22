import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';

export interface PageState<T extends Record<string, any> = Record<string, any>> {
    component: string;
    props: T;
    url: string;
}

export interface VisitOptions {
    method?: 'get' | 'post' | 'put' | 'patch' | 'delete';
    data?: Record<string, any>;
    preserveScroll?: boolean;
    preserveState?: boolean;
    replace?: boolean;
    onBefore?: () => void;
    onStart?: () => void;
    onSuccess?: (page: PageState) => void;
    onError?: (errors: Record<string, string>) => void;
    onFinish?: () => void;
}

interface AdapterContextValue {
    page: PageState;
    isNavigating: boolean;
    visit: (url: string, options?: VisitOptions) => Promise<void>;
    reload: (options?: VisitOptions) => Promise<void>;
}

const AdapterContext = createContext<AdapterContextValue | null>(null);

type Listener = {
    visit: (url: string, options?: VisitOptions) => Promise<void>;
    reload: (options?: VisitOptions) => Promise<void>;
};
let activeRouter: Listener | null = null;

function flattenErrors(raw: unknown): Record<string, string> {
    const out: Record<string, string> = {};
    if (!raw || typeof raw !== 'object') return out;
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
        if (Array.isArray(v) && v.length > 0) {
            out[k] = String(v[0]);
        } else if (typeof v === 'string') {
            out[k] = v;
        }
    }
    return out;
}

async function fetchPageData(targetUrl: string): Promise<PageState & { redirect?: string }> {
    const parsed = new URL(targetUrl, window.location.origin);
    const pathWithQuery = `${parsed.pathname}${parsed.search}`;
    const resp = await fetch(`/api/page-data?path=${encodeURIComponent(pathWithQuery)}`, {
        headers: { Accept: 'application/json' },
        credentials: 'same-origin',
    });
    const json = (await resp.json()) as PageState & { redirect?: string };
    return json;
}

export function InertiaAdapterProvider({
    initialPage,
    children,
}: {
    initialPage: PageState;
    children: (page: PageState) => React.ReactNode;
}) {
    const [page, setPage] = useState<PageState>(initialPage);
    const [isNavigating, setIsNavigating] = useState(false);
    const pageRef = useRef(page);
    pageRef.current = page;

    const navigateToGet = useCallback(async (targetUrl: string, options: VisitOptions = {}) => {
        const parsed = new URL(targetUrl, window.location.origin);
        if (parsed.origin !== window.location.origin) {
            window.location.href = targetUrl;
            return;
        }

        setIsNavigating(true);
        options.onStart?.();
        try {
            const resolved = await fetchPageData(`${parsed.pathname}${parsed.search}`);
            if (resolved.redirect) {
                const redirUrl = new URL(resolved.redirect, window.location.origin);
                const nextResolved = await fetchPageData(`${redirUrl.pathname}${redirUrl.search}`);
                const nextState: PageState = {
                    component: nextResolved.component,
                    props: nextResolved.props || {},
                    url: `${redirUrl.pathname}${redirUrl.search}${redirUrl.hash}`,
                };
                window.history.replaceState(null, '', nextState.url);
                setPage(nextState);
                if (!options.preserveScroll) window.scrollTo(0, 0);
                options.onSuccess?.(nextState);
                return;
            }

            const finalUrl = `${parsed.pathname}${parsed.search}${parsed.hash}`;
            if (options.replace) {
                window.history.replaceState(null, '', finalUrl);
            } else if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== finalUrl) {
                window.history.pushState(null, '', finalUrl);
            }

            const nextState: PageState = {
                component: resolved.component,
                props: resolved.props || {},
                url: finalUrl,
            };
            setPage(nextState);

            if (parsed.hash) {
                requestAnimationFrame(() => {
                    const el = document.getElementById(parsed.hash.slice(1));
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                });
            } else if (!options.preserveScroll) {
                window.scrollTo(0, 0);
            }

            options.onSuccess?.(nextState);
        } catch (err) {
            console.error('Navigation error:', err);
        } finally {
            setIsNavigating(false);
            options.onFinish?.();
        }
    }, []);

    const visit = useCallback(
        async (url: string, options: VisitOptions = {}) => {
            const method = (options.method || 'get').toLowerCase() as NonNullable<VisitOptions['method']>;
            options.onBefore?.();

            if (method === 'get') {
                await navigateToGet(url, options);
                return;
            }

            setIsNavigating(true);
            options.onStart?.();
            try {
                const resp = await fetch(url, {
                    method: method.toUpperCase(),
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    credentials: 'same-origin',
                    body: options.data ? JSON.stringify(options.data) : undefined,
                });

                const payload = (await resp.json().catch(() => ({}))) as Record<string, any>;

                if (resp.status === 422) {
                    const errors = flattenErrors(payload.errors);
                    options.onError?.(errors);
                    return;
                }

                if (!resp.ok) {
                    const errors = flattenErrors(payload.errors);
                    if (Object.keys(errors).length === 0) {
                        errors.message = payload.message || payload.error || 'Request failed.';
                    }
                    options.onError?.(errors);
                    return;
                }

                if (payload.redirect) {
                    await navigateToGet(payload.redirect, { ...options, replace: false });
                    return;
                }

                const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
                const refreshed = await fetchPageData(currentUrl);
                const nextState: PageState = {
                    component: refreshed.component,
                    props: refreshed.props || {},
                    url: currentUrl,
                };
                setPage(nextState);
                options.onSuccess?.(nextState);
            } catch (err) {
                console.error('Action request failed:', err);
                options.onError?.({ message: 'Network error. Please try again.' });
            } finally {
                setIsNavigating(false);
                options.onFinish?.();
            }
        },
        [navigateToGet]
    );

    const reload = useCallback(
        async (options: VisitOptions = {}) => {
            const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
            await navigateToGet(currentUrl, { preserveScroll: true, replace: true, ...options });
        },
        [navigateToGet]
    );

    useEffect(() => {
        activeRouter = { visit, reload };
        const onPopState = () => {
            const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
            navigateToGet(currentUrl, { replace: true });
        };
        window.addEventListener('popstate', onPopState);
        return () => {
            window.removeEventListener('popstate', onPopState);
        };
    }, [visit, reload, navigateToGet]);

    const ctxValue = useMemo(
        () => ({ page, isNavigating, visit, reload }),
        [page, isNavigating, visit, reload]
    );

    return <AdapterContext.Provider value={ctxValue}>{children(page)}</AdapterContext.Provider>;
}

export function usePage<T extends Record<string, any> = Record<string, any>>(): PageState<T> {
    const ctx = useContext(AdapterContext);
    if (!ctx) {
        return {
            component: 'Welcome',
            props: {} as T,
            url: typeof window !== 'undefined' ? window.location.pathname : '/',
        };
    }
    return ctx.page as PageState<T>;
}

export function Head({ title, children }: { title?: string; children?: React.ReactNode }) {
    useEffect(() => {
        if (title) {
            const suffix = 'CIE - Bennett University Hatchery';
            document.title = title.includes('CIE') ? title : `${title} - ${suffix}`;
        }
    }, [title]);

    return <>{children}</>;
}

export type InertiaLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> &
    React.ButtonHTMLAttributes<HTMLButtonElement> & {
        href: string;
        method?: 'get' | 'post' | 'put' | 'patch' | 'delete';
        as?: 'a' | 'button';
        data?: Record<string, any>;
        preserveScroll?: boolean;
        preserveState?: boolean;
    };

type LinkProps = InertiaLinkProps;

export function Link({
    href,
    method = 'get',
    as = 'a',
    data,
    preserveScroll,
    preserveState,
    onClick,
    children,
    ...rest
}: LinkProps) {
    const ctx = useContext(AdapterContext);

    const handleClick = (e: React.MouseEvent<HTMLElement>) => {
        onClick?.(e as any);
        if (e.defaultPrevented) return;

        if (method !== 'get') {
            e.preventDefault();
            ctx?.visit(href, { method, data, preserveScroll, preserveState });
            return;
        }

        if (
            e.metaKey ||
            e.ctrlKey ||
            e.shiftKey ||
            e.altKey ||
            rest.target === '_blank' ||
            rest.download
        ) {
            return;
        }

        try {
            const parsed = new URL(href, window.location.origin);
            if (parsed.origin !== window.location.origin) return;
            e.preventDefault();
            ctx?.visit(href, { method: 'get', preserveScroll, preserveState });
        } catch {
            // fallback to browser navigation
        }
    };

    if (as === 'button') {
        return (
            <button type="button" onClick={handleClick} {...(rest as any)}>
                {children}
            </button>
        );
    }

    return (
        <a href={href} onClick={handleClick} {...(rest as any)}>
            {children}
        </a>
    );
}

export const router = {
    visit(url: string, options?: VisitOptions) {
        if (activeRouter) return activeRouter.visit(url, options);
        window.location.href = url;
        return Promise.resolve();
    },
    get(url: string, data?: Record<string, any>, options?: VisitOptions) {
        const query = data ? `?${new URLSearchParams(data as Record<string, string>).toString()}` : '';
        return this.visit(`${url}${query}`, { ...options, method: 'get' });
    },
    post(url: string, data?: Record<string, any>, options?: VisitOptions) {
        return this.visit(url, { ...options, method: 'post', data });
    },
    put(url: string, data?: Record<string, any>, options?: VisitOptions) {
        return this.visit(url, { ...options, method: 'put', data });
    },
    patch(url: string, data?: Record<string, any>, options?: VisitOptions) {
        return this.visit(url, { ...options, method: 'patch', data });
    },
    delete(url: string, options?: VisitOptions) {
        return this.visit(url, { ...options, method: 'delete' });
    },
    reload(options?: VisitOptions) {
        if (activeRouter) return activeRouter.reload(options);
        window.location.reload();
        return Promise.resolve();
    },
};

export function useForm<T extends Record<string, any>>(initialValues: T) {
    const initialRef = useRef(initialValues);
    const [data, setDataState] = useState<T>(initialValues);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Partial<Record<keyof T, string>> & Record<string, string>>({});
    const [wasSuccessful, setWasSuccessful] = useState(false);
    const [recentlySuccessful, setRecentlySuccessful] = useState(false);
    const transformRef = useRef<(d: T) => any>((d) => d);

    const setData = useCallback(
        (keyOrData: keyof T | Partial<T> | ((prev: T) => T), value?: any) => {
            if (typeof keyOrData === 'function') {
                setDataState((prev) => (keyOrData as (p: T) => T)(prev));
            } else if (typeof keyOrData === 'object' && keyOrData !== null) {
                setDataState((prev) => ({ ...prev, ...keyOrData }));
            } else {
                setDataState((prev) => ({ ...prev, [keyOrData]: value }));
            }
        },
        []
    );

    const reset = useCallback((...fields: (keyof T)[]) => {
        if (fields.length === 0) {
            setDataState(initialRef.current);
        } else {
            setDataState((prev) => {
                const next = { ...prev };
                for (const f of fields) {
                    next[f] = initialRef.current[f];
                }
                return next;
            });
        }
    }, []);

    const clearErrors = useCallback((...fields: (keyof T)[]) => {
        if (fields.length === 0) {
            setErrors({});
        } else {
            setErrors((prev) => {
                const next = { ...prev };
                for (const f of fields) {
                    delete next[f as string];
                }
                return next;
            });
        }
    }, []);

    const setError = useCallback((field: keyof T | Record<string, string>, value?: string) => {
        if (typeof field === 'object') {
            setErrors((prev) => ({ ...prev, ...field }));
        } else if (value !== undefined) {
            setErrors((prev) => ({ ...prev, [field as string]: value }));
        }
    }, []);

    const submit = useCallback(
        async (
            method: 'get' | 'post' | 'put' | 'patch' | 'delete',
            url: string,
            options: VisitOptions = {}
        ) => {
            setProcessing(true);
            setErrors({});
            setWasSuccessful(false);

            const payloadData = transformRef.current(data);

            await router.visit(url, {
                ...options,
                method,
                data: payloadData,
                onError: (errs) => {
                    setErrors(errs as any);
                    options.onError?.(errs);
                },
                onSuccess: (page) => {
                    setWasSuccessful(true);
                    setRecentlySuccessful(true);
                    setTimeout(() => setRecentlySuccessful(false), 2000);
                    options.onSuccess?.(page);
                },
                onFinish: () => {
                    setProcessing(false);
                    options.onFinish?.();
                },
            });
        },
        [data]
    );

    return {
        data,
        setData,
        processing,
        errors,
        wasSuccessful,
        recentlySuccessful,
        hasErrors: Object.keys(errors).length > 0,
        isDirty: JSON.stringify(data) !== JSON.stringify(initialRef.current),
        reset,
        clearErrors,
        setError,
        transform: (cb: (d: T) => any) => {
            transformRef.current = cb;
        },
        get: (url: string, options?: VisitOptions) => submit('get', url, options),
        post: (url: string, options?: VisitOptions) => submit('post', url, options),
        put: (url: string, options?: VisitOptions) => submit('put', url, options),
        patch: (url: string, options?: VisitOptions) => submit('patch', url, options),
        delete: (url: string, options?: VisitOptions) => submit('delete', url, options),
    };
}
