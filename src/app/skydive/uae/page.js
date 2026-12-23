// GitHub Pages cannot serve a server redirect, so this path answers with a real page:
// a canonical pointing at the full country page and an immediate meta refresh to it.
// Same shape as /skydive/czechia/.
export const metadata = {
  title: "Skydiving in UAE | Skillhac",
  description: "UAE is the United Arab Emirates here. This page sends you to the United Arab Emirates page.",
  alternates: { canonical: "https://skillhac.com/skydive/united-arab-emirates/" },
};

export default function Uae() {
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
      <meta httpEquiv="refresh" content="0; url=/skydive/united-arab-emirates/" />
      <p className="hero-handwritten" style={{ fontSize: "clamp(2.4rem, 7vw, 4rem)", lineHeight: 1.1 }}>
        UAE is the United Arab Emirates
      </p>
      <p style={{ maxWidth: "34rem" }}>
        Taking you to the United Arab Emirates page.
      </p>
      <a href="/skydive/united-arab-emirates/" className="btn-fund" style={{ marginTop: "1rem" }}>
        Skydiving in the United Arab Emirates
      </a>
    </main>
  );
}
