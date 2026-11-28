// lib/oauth.ts
import crypto from "crypto";

export const GITHUB = {
    authorizeUrl: "https://github.com/login/oauth/authorize",
    tokenUrl: "https://github.com/login/oauth/access_token",
    userUrl: "https://api.github.com/user",
    scopes: "read:user user:email",   // minimal read‑only scopes
} as const;

export function generateState(): string {
    return crypto.randomBytes(16).toString("hex");
}

export function generateCodeVerifier(): string {
    return crypto.randomBytes(32).toString("base64url");
}

export async function generateCodeChallenge(verifier: string): Promise<string> {
    const hash = crypto.createHash("sha256").update(verifier).digest();
    return hash.toString("base64url");
}