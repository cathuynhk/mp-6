// middleware.ts
import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Protect only /profile
    if (pathname.startsWith("/profile")) {
        const sessionToken = request.cookies.get("session_token")?.value;

        if (!sessionToken) {
            const loginUrl = new URL("/", request.url);
            loginUrl.searchParams.set("error", "login_required");
            return NextResponse.redirect(loginUrl);
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/profile/:path*"],
};