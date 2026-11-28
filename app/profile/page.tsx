// app/profile/page.tsx
import { connection } from "next/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { GITHUB } from "@/lib/oauth";
import styles from "./profile.module.css";

export const instant = false; // allows blocking route

interface GitHubUser {
    login: string;
    name: string | null;
    email: string | null;
    avatar_url: string;
    html_url: string;
}

export default async function ProfilePage() {
    await connection();   // tells Next.js: this route is request-bound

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
        cache: "no-store",
    });

    if (!userRes.ok) {
        redirect("/?error=session_expired");
    }

    const user: GitHubUser = await userRes.json();

    return (
        <main className={styles.main}>
            <div className={styles.card}>
                <img
                    src={user.avatar_url}
                    alt={`${user.login}'s avatar`}
                    className={styles.avatar}
                />
                <h1>{user.name || user.login}</h1>
                <p><strong>Username:</strong> {user.login}</p>
                {user.name && <p><strong>Name:</strong> {user.name}</p>}
                {user.email && <p><strong>Email:</strong> {user.email}</p>}
                <p>
                    <a
                        href={user.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                    >
                        View on GitHub
                    </a>
                </p>
                <a href="/logout" className={styles.backButton}>
                    Go back
                </a>
            </div>
        </main>
    );
}