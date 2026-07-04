"use client";

// Root-level boundary. Renders its own <html> because the root layout
// itself failed — keep this minimal and dependency-free.
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          background: "#050705",
          color: "#F2F5F2",
          fontFamily: "system-ui, sans-serif",
          display: "flex",
          minHeight: "100vh",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
            XRPMan hit a critical error.
          </h1>
          <p style={{ color: "#9CA89C", marginTop: "0.75rem" }}>
            Reload the page or try again.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "1.5rem",
              background: "#00FF00",
              color: "#000",
              border: 0,
              borderRadius: "6px",
              padding: "0.6rem 1.4rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
