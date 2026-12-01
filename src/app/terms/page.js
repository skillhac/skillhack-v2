import { seo } from "@/lib/seo";
import Footer from "@/components/Footer";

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
        <p className="terms-updated">Last updated: December 2026</p>

        <div className="terms-body">
          <h2>About this website</h2>
          <p>This is the official website of Syam Kumar S S, athlete and motivational speaker from Thiruvananthapuram, Kerala, India. It shares his story, achievements, mission and media coverage.</p>

          <h2>Content</h2>
          <p>All text, photos and videos on this site belong to Syam Kumar or are used with permission from the publications and creators credited. You may share links to this site freely. Please do not copy or reuse the content itself without written permission.</p>

          <h2>Accuracy</h2>
          <p>Every effort is made to keep the information here accurate and current. Records, achievements and plans are described in good faith and may evolve as the mission moves forward.</p>

          <h2>External links</h2>
          <p>This site links to external platforms such as Instagram, YouTube, LinkedIn, WhatsApp and Buy Me a Coffee. Those platforms have their own terms and policies, and this site is not responsible for their content or availability.</p>

          <h2>Support and contributions</h2>
          <p>Voluntary contributions made through the linked Buy Me a Coffee page go toward training, equipment and mission expenses. They are gifts of support, not purchases, and are handled by that platform under its own terms.</p>

          <h2>Contact</h2>
          <p>For any questions about this site or these terms, write to skillhac@gmail.com.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
