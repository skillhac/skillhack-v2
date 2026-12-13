import { seo } from "@/lib/seo";
import Footer from "@/components/Footer";
import { RefundBody } from "@/components/LegalBodies";

export const metadata = seo({
  title: "Refund and Return Policy | Syam Kumar S S",
  description: "What happens to money sent through skillhac.com: donations, the shop when it opens, speaking engagements, how to ask for a refund, and how to complain.",
  path: "/refund-and-return/",
});

export default function RefundPage() {
  return (
    <>
      <main className="terms-main">
        <h1 className="terms-title">Refund and Return Policy</h1>
        <p className="terms-updated">Last updated: December 10, 2026. This plain-language policy is not legal advice and has not been reviewed by a lawyer.</p>

        <RefundBody />
      </main>
      <Footer />
    </>
  );
}
