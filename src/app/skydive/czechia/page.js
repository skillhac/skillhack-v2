// GitHub Pages cannot serve a server redirect, so this path answers with a real page:
// a canonical pointing at the renamed country page and an immediate meta refresh to it.
export const metadata = {
  title: "Skydiving in Czechia | Skillhac",
  description: "Czechia is the same country as the Czech Republic here. This page sends you to the Czech Republic page.",
  alternates: { canonical: "https://skillhac.com/skydive/czech-republic/" },
};

export default function Czechia() {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "8rem 1.5rem 4rem",
        gap: "1rem",
      }}
    >
      <meta httpEquiv="refresh" content="0; url=/skydive/czech-republic/" />
      <p className="hero-handwritten" style={{ fontSize: "clamp(2.4rem, 7vw, 4rem)", lineHeight: 1.1 }}>
        Czechia is the Czech Republic
      </p>
      <p style={{ maxWidth: "34rem" }}>
        Taking you to the Czech Republic page.
      </p>
      <a href="/skydive/czech-republic/" className="btn-fund" style={{ marginTop: "1rem" }}>
        Skydiving in the Czech Republic
      </a>
    </main>
  );
}
