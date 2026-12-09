import { seo } from "@/lib/seo";
import Footer from "@/components/Footer";
import { TermsBody } from "@/components/LegalBodies";

export const metadata = seo({
  title: "Terms and Conditions | Syam Kumar S S",
  description: "Terms and conditions for skillhac.com: bookings, programme enrolment, payments and use of this website.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <>
      <main className="terms-main">
        <h1 className="terms-title">Terms and Conditions</h1>
        <p className="terms-updated">Last updated: December 10, 2026. This plain-language template is not legal advice and has not been reviewed by a lawyer.</p>

        <TermsBody />
      </main>
      <Footer />
    </>
  );
}
