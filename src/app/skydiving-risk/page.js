import { seo } from "@/lib/seo";
import Footer from "@/components/Footer";
import { RiskBody } from "@/components/LegalBodies";

export const metadata = seo({
  title: "Risk and Medical Notice | Syam Kumar S S",
  description: "Skydiving, paragliding and scuba diving carry a risk of serious injury or death. Read this notice and the medical declaration for each activity before you enquire.",
  path: "/skydiving-risk/",
});

export default function Page() {
  return (
    <>
      <main className="terms-main">
        <h1 className="terms-title">Risk and Medical Notice</h1>
        <p className="terms-updated">Last updated: December 10, 2026. This plain-language template is not legal advice and has not been reviewed by a lawyer.</p>
        <RiskBody />
      </main>
      <Footer />
    </>
  );
}
