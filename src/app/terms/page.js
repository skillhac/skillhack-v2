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
        <p className="terms-updated">Last updated: December 2026. Draft, pending legal review.</p>

        <div className="terms-body">
          <h2>About this website</h2>
          <p>This is the official website of Syam Kumar S S, athlete and motivational speaker from Thiruvananthapuram, Kerala, India. It shares his story, achievements, mission and media coverage.</p>

          <h2>Content</h2>
          <p>All text, photos and videos on this site belong to Syam Kumar or are used with permission from the publications and creators credited. You may share links to this site freely. Please do not copy or reuse the content itself without written permission.</p>

          <h2>Accuracy</h2>
          <p>Every effort is made to keep the information here accurate and current. Records, achievements and plans are described in good faith and may evolve as the mission moves forward.</p>

          <h2>External links</h2>
          <p>This site links to external platforms such as Instagram, YouTube, LinkedIn, WhatsApp and Buy Me a Coffee. Those platforms have their own terms and policies, and this site is not responsible for their content or availability.</p>

          <h2>Enquiries, bookings and travel arrangements</h2>
          <p>Forms on this site only send me an enquiry. They do not create a booking, a contract or a promise of a place, a licence, a price or a date. Nothing is confirmed until it is confirmed to you in writing. Any skydiving training is given by licensed instructors at dropzones, not by me, and each dropzone sets its own fees, rules, waivers and refund terms. Where I help with travel, stay or logistics, I will say so in writing, tell you what is included and tell you if I earn a commission, before you pay anything.</p>

          <h2>Skydiving risk and health</h2>
          <p>Please read the <a href="/skydiving-risk">Skydiving Risk and Medical Notice</a>. Nothing on this site is medical, training or safety advice.</p>

          <h2>Your details</h2>
          <p>See the <a href="/privacy">Privacy Policy</a> for how details sent through the forms are handled.</p>

          <h2>Limits of responsibility</h2>
          <p>This site is provided as it is. To the extent the law allows, I am not liable for losses from relying on the information here, from outside links, or from the acts of third parties such as dropzones, instructors and platforms.</p>

          <h2>Law</h2>
          <p>These terms are governed by the laws of India. Courts in Thiruvananthapuram, Kerala, have jurisdiction, unless the law gives you the right to go elsewhere.</p>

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
