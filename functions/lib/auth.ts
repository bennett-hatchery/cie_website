import bcrypt from 'bcryptjs';
import { AuthUser, Env } from './types';

export const SESSION_COOKIE_NAME = 'cie_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

interface SessionPayload {
    uid: number;
    exp: number;
}

function toBase64Url(bytes: Uint8Array): string {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
        bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str: string): Uint8Array | null {
    try {
        const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
        const bin = atob(padded);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) {
            bytes[i] = bin.charCodeAt(i);
        }
        return bytes;
    } catch {
        return null;
    }
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
    const enc = new TextEncoder();
    return crypto.subtle.importKey(
        'raw',
        enc.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign', 'verify']
    );
}

export function getSessionSecret(env: Env, requestUrl?: string): string | null {
    if (env.SESSION_SECRET && env.SESSION_SECRET.trim().length >= 16) {
        return env.SESSION_SECRET.trim();
    }
    if (requestUrl) {
        try {
            const host = new URL(requestUrl).hostname;
            if (host === 'localhost' || host === '127.0.0.1') {
                return 'local-dev-only-session-secret-change-in-prod';
            }
        } catch {
            // ignore invalid URL
        }
    }
    return null;
}

export async function signSessionToken(userId: number, secret: string, remember = false): Promise<string> {
    const maxAge = remember ? SESSION_MAX_AGE_SECONDS : 60 * 60 * 12;
    const payload: SessionPayload = {
        uid: userId,
        exp: Math.floor(Date.now() / 1000) + maxAge,
    };
    const enc = new TextEncoder();
    const payloadB64 = toBase64Url(enc.encode(JSON.stringify(payload)));
    const key = await getHmacKey(secret);
    const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(payloadB64)));
    return `${payloadB64}.${toBase64Url(sig)}`;
}

export async function verifySessionToken(token: string, secret: string): Promise<SessionPayload | null> {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [payloadB64, sigB64] = parts;
    const sigBytes = fromBase64Url(sigB64);
    const payloadBytes = fromBase64Url(payloadB64);
    if (!sigBytes || !payloadBytes) return null;

    const key = await getHmacKey(secret);
    const enc = new TextEncoder();
    const valid = await crypto.subtle.verify(
        'HMAC',
        key,
        sigBytes.buffer as ArrayBuffer,
        enc.encode(payloadB64)
    );
    if (!valid) return null;

    try {
        const parsed = JSON.parse(new TextDecoder().decode(payloadBytes)) as SessionPayload;
        if (!parsed.uid || !parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
            return null;
        }
        return parsed;
    } catch {
        return null;
    }
}

export function parseCookies(cookieHeader: string | null): Record<string, string> {
    const out: Record<string, string> = {};
    if (!cookieHeader) return out;
    for (const part of cookieHeader.split(';')) {
        const idx = part.indexOf('=');
        if (idx === -1) continue;
        const k = part.slice(0, idx).trim();
        const v = part.slice(idx + 1).trim();
        if (k) out[k] = decodeURIComponent(v);
    }
    return out;
}

export function buildSessionCookie(token: string, requestUrl: string, remember = false): string {
    const isHttps = requestUrl.startsWith('https://');
    const maxAge = remember ? SESSION_MAX_AGE_SECONDS : 60 * 60 * 12;
    return [
        `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
        'Path=/',
        'HttpOnly',
        'SameSite=Lax',
        isHttps ? 'Secure' : '',
        `Max-Age=${maxAge}`,
    ]
        .filter(Boolean)
        .join('; ');
}

export function buildLogoutCookie(requestUrl: string): string {
    const isHttps = requestUrl.startsWith('https://');
    return [
        `${SESSION_COOKIE_NAME}=`,
        'Path=/',
        'HttpOnly',
        'SameSite=Lax',
        isHttps ? 'Secure' : '',
        'Max-Age=0',
    ]
        .filter(Boolean)
        .join('; ');
}

export async function verifyPassword(plain: string, storedHash: string): Promise<boolean> {
    const normalized = storedHash.startsWith('$2y$') ? `$2b$${storedHash.slice(4)}` : storedHash;
    return bcrypt.compare(plain, normalized);
}

export async function hashPassword(plain: string): Promise<string> {
    return bcrypt.hash(plain, 10);
}

export async function getAuthenticatedUser(request: Request, env: Env): Promise<AuthUser | null> {
    const secret = getSessionSecret(env, request.url);
    if (!secret) return null;

    const cookies = parseCookies(request.headers.get('Cookie'));
    const token = cookies[SESSION_COOKIE_NAME];
    if (!token) return null;

    const payload = await verifySessionToken(token, secret);
    if (!payload) return null;

    const row = await env.DB.prepare(
        'SELECT id, name, email, is_admin, email_verified_at FROM users WHERE id = ?'
    )
        .bind(payload.uid)
        .first<{
            id: number;
            name: string;
            email: string;
            is_admin: number;
            email_verified_at: string | null;
        }>();

    if (!row) return null;

    return {
        id: row.id,
        name: row.name,
        email: row.email,
        is_admin: Boolean(row.is_admin),
        email_verified_at: row.email_verified_at,
    };
}

export async function ensureBootstrapAdmin(env: Env): Promise<void> {
    const adminEmail = env.ADMIN_EMAIL?.trim();
    const adminPassword = env.ADMIN_PASSWORD;
    if (!adminEmail || !adminPassword) return;

    const existing = await env.DB.prepare('SELECT COUNT(*) as cnt FROM users WHERE is_admin = 1').first<{
        cnt: number;
    }>();
    if (existing && existing.cnt > 0) return;

    const hashed = await hashPassword(adminPassword);
    const name = env.ADMIN_NAME?.trim() || 'Bennett CIE Administrator';
    await env.DB.prepare(
        `INSERT INTO users (name, email, password, is_admin, email_verified_at)
         VALUES (?, ?, ?, 1, datetime('now'))
         ON CONFLICT(email) DO UPDATE SET password = excluded.password, is_admin = 1`
    )
        .bind(name, adminEmail.toLowerCase(), hashed)
        .run();
}
