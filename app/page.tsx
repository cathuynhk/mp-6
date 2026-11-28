// app/page.tsx
export default function Home() {
    return (
        <main style={{ textAlign: "center", marginTop: "4rem" }}>
            <h1>MP-6 OAuth Demo</h1>
            <p>Sign in with your GitHub account to view your profile.</p>
            <a
                href="/login"
                style={{
                    display: "inline-block",
                    padding: "0.75rem 1.5rem",
                    backgroundColor: "#24292e",
                    color: "#fff",
                    borderRadius: "6px",
                    textDecoration: "none",
                }}
            >
                Sign in with GitHub
            </a>
        </main>
    );
}