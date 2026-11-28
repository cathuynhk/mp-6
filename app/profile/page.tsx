// app/profile/page.tsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { GITHUB } from "@/lib/oauth";

interface GitHubUser {
    login: string;
    name: string | null;
    email: string | null;
    avatar_url: string;
    html_url: string;
}

export default async function ProfilePage() {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("session_token")?.value;

    if (!sessionToken) {
        redirect("/?error=login_required");
    }

    const userRes = await fetch(GITHUB.userUrl, {
        headers: {
            Authorization: `Bearer ${sessionToken}`,
            Accept: "application/vnd.github+json",
        },
        // Disable caching so a refreshed page reflects the current session
        cache: "no-store",
    });

    if (!userRes.ok) {
        redirect("/?error=session_expired");
    }

    const user: GitHubUser = await userRes.json();

    return (
        <main style={{ maxWidth: "600px", margin: "2rem auto", padding: "0 1rem" }}>
            <h1>Your Profile</h1>
            <img
                src={user.avatar_url}
                alt={`${user.login}'s avatar`}
                width={120}
                height={120}
                style={{ borderRadius: "50%" }}
            />
            <p><strong>Username:</strong> {user.login}</p>
            {user.name && <p><strong>Name:</strong> {user.name}</p>}
            {user.email && <p><strong>Email:</strong> {user.email}</p>}
            <p>
                <a href={user.html_url} target="_blank" rel="noopener noreferrer">
                    View on GitHub
                </a>
            </p>
            <a href="/logout">Sign out</a>
        </main>
    );
}