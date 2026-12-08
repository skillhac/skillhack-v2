import { seo } from "@/lib/seo";
import Footer from "@/components/Footer";
import { RiskBody } from "@/components/LegalBodies";

export const metadata = seo({
  title: "Skydiving Risk and Medical Notice | Syam Kumar S S",
  description: "Skydiving carries a risk of serious injury or death. Read this notice before any enquiry about skydiving, wind tunnel or high altitude jumping.",
  path: "/skydiving-risk/",
});

export default function SkydivingRiskPage() {
  return (
    <>
      <main className="terms-main">
        <h1 className="terms-title">Skydiving Risk and Medical Notice</h1>
        <p className="terms-updated">Last updated: December 8, 2026. This plain-language template is not legal advice and has not been reviewed by a lawyer.</p>

        <RiskBody />
      </main>
      <Footer />
    </>
  );
}
