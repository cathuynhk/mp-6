// app/logout/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
    const cookieStore = await cookies();
    cookieStore.delete("session_token");
    return NextResponse.redirect(new URL("/", process.env.OAUTH_REDIRECT_URI!.replace("/auth/callback", "")));
}