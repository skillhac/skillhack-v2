import { seo } from "@/lib/seo";
import Footer from "@/components/Footer";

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
        <p className="terms-updated">Last updated: December 2026. Draft, pending legal review.</p>

        <div className="terms-body">
          <h2>Skydiving is dangerous</h2>
          <p>Skydiving, paragliding, wind tunnel flying, wingsuit flying and high altitude jumping carry a real risk of serious injury, permanent disability and death, even with good training and correct equipment. Nothing on this website removes that risk.</p>

          <h2>Who I am and who I am not</h2>
          <p>I am a skydiver. I hold a B licence. I am not a skydiving instructor, examiner, rigger, doctor or coach, and I do not teach skydiving or issue licences. Any training, licence, rating or medical clearance comes only from licensed instructors, dropzones and doctors, under their own rules and the rules of bodies such as USPA, the Aero Club of India and the FAI.</p>

          <h2>My own story is not advice</h2>
          <p>What I describe on this site, including my medical history, my jumps, my equipment choices, my adapted techniques, and my plans for a wingsuit or high altitude jump, is my personal experience and my personal plan. It is not medical advice, training advice or a safety recommendation for you. Plans, costs and dates on this site are estimates and can change.</p>

          <h2>Medical fitness</h2>
          <p>Some conditions, including a transplant, long-term medicines, spine or kidney conditions, heart or lung conditions, pregnancy and others, can make skydiving unsafe or need a doctor's written clearance and the dropzone's agreement. Talk to your own doctor before you consider skydiving or high altitude flying. Dropzones can refuse anyone on medical or safety grounds.</p>

          <h2>Your own responsibility</h2>
          <p>Every jump needs a licensed dropzone, current waivers, insurance that you have checked yourself, and equipment that is in date and inspected by a certified rigger. You choose whether to take part. I do not take responsibility for the training, equipment, aircraft or decisions of any dropzone, instructor or other third party.</p>

          <h2>Contact</h2>
          <p>Questions about this notice: skillhac@gmail.com.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
