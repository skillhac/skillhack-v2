import { seo } from "@/lib/seo";
import Footer from "@/components/Footer";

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
        <p className="terms-updated">Last updated: December 2026. Draft, pending legal review.</p>

        <div className="terms-body">
          <h2>Who this covers</h2>
          <p>This policy covers skillhac.com, the personal website of Syam Kumar S S, Thiruvananthapuram, Kerala, India. Questions go to skillhac@gmail.com.</p>

          <h2>What I collect</h2>
          <p>Only what you choose to send through a form on this site: your name, email address, phone number (if you add it), preferred dates or batch, and your message. If you message me on WhatsApp or by email, I see what you send and your contact details on that app.</p>
          <p>The site itself does not ask you to create an account and does not sell anything.</p>

          <h2>Why I use it</h2>
          <p>To read and answer your enquiry or booking request, and to contact you about it. I do not use your details for anything unrelated, and I do not sell or rent them.</p>

          <h2>Who handles it</h2>
          <p>Form messages are passed to my email through the FormSubmit service. The site is hosted on GitHub Pages and served through Cloudflare, which process basic technical data such as your IP address and browser to deliver and protect the pages. YouTube videos and images are loaded from YouTube and other outside hosts, and links to Instagram, LinkedIn, WhatsApp and Buy Me a Coffee take you to those services. Each of them has its own privacy policy and I do not control them.</p>
          <p>Your details can be stored outside India because of these services.</p>

          <h2>How long I keep it</h2>
          <p>I keep enquiry messages only as long as needed to deal with them and for a reasonable period after, then delete them. You can ask me to delete yours at any time.</p>

          <h2>Your choices</h2>
          <p>You can ask to see, correct or delete the details I hold about you, or withdraw your consent to being contacted, by writing to skillhac@gmail.com. I will answer within a reasonable time.</p>

          <h2>Health information</h2>
          <p>Please do not send medical records through the website forms. If a programme ever needs health details, I will tell you what is needed and how it will be handled before you share anything.</p>

          <h2>Children</h2>
          <p>The forms are for adults. If you are under 18, please ask a parent or guardian to write to me.</p>

          <h2>Changes</h2>
          <p>I may update this page as the site changes. The date at the top shows the latest version.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
