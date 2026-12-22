export interface Env {
    DB: D1Database;
    ASSETS: Fetcher;
    SESSION_SECRET?: string;
    BHIMS_BASE_URLS?: string;
    ADMIN_EMAIL?: string;
    ADMIN_PASSWORD?: string;
    ADMIN_NAME?: string;
}

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    is_admin: boolean;
    email_verified_at: string | null;
}

export interface HandlerContext {
    request: Request;
    env: Env;
    user: AuthUser | null;
    id?: number;
}
