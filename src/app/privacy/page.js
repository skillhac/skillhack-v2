import { seo } from "@/lib/seo";
import Footer from "@/components/Footer";
import { PrivacyBody } from "@/components/LegalBodies";

export const metadata = seo({
  title: "Privacy Policy | Syam Kumar S S",
  description: "How skillhac.com handles the details you send through its forms and what third-party services it uses.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <>
      <main className="terms-main">
        <h1 className="terms-title">Privacy Policy</h1>
        <p className="terms-updated">Last updated: December 10, 2026. This plain-language template is not legal advice and has not been reviewed by a lawyer.</p>

        <PrivacyBody />
      </main>
      <Footer />
    </>
  );
}
