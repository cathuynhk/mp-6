// app/login/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
    GITHUB,
    generateState,
    generateCodeVerifier,
    generateCodeChallenge,
} from "@/lib/oauth";

export async function GET() {
    const state = generateState();
    const codeVerifier = generateCodeVerifier();
    const codeChallenge = await generateCodeChallenge(codeVerifier);

    const cookieStore = await cookies();
    cookieStore.set("oauth_state", state, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 600,          // 10 minutes
        path: "/",
    });
    cookieStore.set("oauth_verifier", codeVerifier, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 600,
        path: "/",
    });

    const params = new URLSearchParams({
        client_id: process.env.GITHUB_CLIENT_ID!,
        redirect_uri: process.env.OAUTH_REDIRECT_URI!,
        scope: GITHUB.scopes,
        state,
        code_challenge: codeChallenge,
        code_challenge_method: "S256",
    });

    return NextResponse.redirect(`${GITHUB.authorizeUrl}?${params.toString()}`);
}