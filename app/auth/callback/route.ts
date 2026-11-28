// app/auth/callback/route.ts
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { GITHUB } from "@/lib/oauth";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const code = searchParams.get("code");
    const returnedState = searchParams.get("state");
    const error = searchParams.get("error");

    if (error || !code) {
        return NextResponse.redirect(new URL("/?error=access_denied", request.url));
    }

    const cookieStore = await cookies();
    const storedState = cookieStore.get("oauth_state")?.value;
    const codeVerifier = cookieStore.get("oauth_verifier")?.value;

    // CSRF check
    if (!storedState || !returnedState || storedState !== returnedState) {
        return NextResponse.redirect(new URL("/?error=invalid_state", request.url));
    }
    if (!codeVerifier) {
        return NextResponse.redirect(new URL("/?error=missing_verifier", request.url));
    }

    // Exchange code → access token (server‑side only)
    const tokenRes = await fetch(GITHUB.tokenUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
            client_id: process.env.GITHUB_CLIENT_ID,
            client_secret: process.env.GITHUB_CLIENT_SECRET,
            code,
            redirect_uri: process.env.OAUTH_REDIRECT_URI,
            code_verifier: codeVerifier,
        }),
    });

    if (!tokenRes.ok) {
        return NextResponse.redirect(new URL("/?error=token_exchange_failed", request.url));
    }

    const tokenData = (await tokenRes.json()) as { access_token: string };

    // Store access token in an HttpOnly session cookie
    cookieStore.set("session_token", tokenData.access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 3600,          // 1 hour; assignment does not require persistence
        path: "/",
    });

    // Clean up temporary OAuth cookies
    cookieStore.delete("oauth_state");
    cookieStore.delete("oauth_verifier");

    return NextResponse.redirect(new URL("/profile", request.url));
}