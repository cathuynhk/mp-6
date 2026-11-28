// app/page.tsx
import styles from "./page.module.css";

export default function Home() {
    return (
        <main className={styles.main}>
            <header className={styles.header}>
                <h1>MP-6 OAuth Demo</h1>
                <p>Sign in with your GitHub account to view your profile.</p>
            </header>
            <a href="/login" className={styles.loginButton}>
                Sign in with GitHub
            </a>
        </main>
    );
}