import Link from "next/link";

export const metadata = {
  title: "Page not found | Syam Kumar S S",
  // A 404 must not carry a canonical: a canonical to / tells Google the URL is a
  // duplicate that redirects, which is why /learn/ was filed as "Page with redirect".
  alternates: {},
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "8rem 1.5rem 4rem",
        gap: "1rem",
      }}
    >
      <p className="hero-handwritten" style={{ fontSize: "clamp(3rem, 10vw, 6rem)", lineHeight: 1 }}>
        Lost in the sky
      </p>
      <p style={{ maxWidth: "34rem" }}>
        This page drifted off course. The rest of the journey is still on
        track.
      </p>
      <Link href="/" className="btn-fund" style={{ marginTop: "1rem" }}>
        Back to home
      </Link>
    </main>
  );
}
