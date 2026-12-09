import PartnerRail from "@/components/PartnerRail";
// Volunteer WhatsApp group invite link (Syam, Dec 5 2026). Do not replace with a personal number.
// Fallback only, not in use: a direct wa.me chat link built from a phone number. Do not use unless Syam says so.
const VOLUNTEER_GROUP_INVITE_LINK = "https://chat.whatsapp.com/De2JPdXEj9aJ28CmUFjcyV?s=cl&p=a&iam=2";

export default function RailPreviewSection() {
  const volunteerHref = VOLUNTEER_GROUP_INVITE_LINK || null;
  const groups = [
    ["Investors", "People and organisations who back the mission early."],
    ["Sponsors", "Private and international companies that stand with the mission."],
    ["Official endorsements", "Government and official bodies: seals, logos and letters of endorsement."],
    ["Communities", "Local and international communities walking this road with me."],
    ["Partners", "Organisations and community partners who work with the mission."],
    ["Media partners", "Press, channels and creators who tell the story."],
    ["Prosthetics and engineering partners", "Makers of limbs, harnesses and flight gear who build with the mission."],
    ["Coaching and performance team", "Coaches, tunnel instructors, therapists and trainers behind each jump."],
    ["Foundations and charities", "Foundations and charities that back the mission and the people it serves."],
    ["Gear and technology partners", "Parachute, wingsuit, oxygen, tunnel and tech partners who equip the mission."],
    ["University partners", "Universities and student groups that help develop the mission's work and its volunteers."],
    ["Medical and research partners", "Hospitals, doctors and universities who study and safeguard the flight."],
  ];
  // Maps each column to its partner type in the benefits data.
  const keyFor = { "Official endorsements": "Official endorsement", "Prosthetics and engineering partners": "Prosthetic engineering partners", "Foundations and charities": "Foundations and CSR partners", "Medical and research partners": "Medical research partners" };
  const benefitFor = (t) => BENEFITS.find((b) => b[0] === (keyFor[t] || t));
  return (
    <section className="supporters-section" style={{ maxWidth: 'none', margin: '0 auto 3rem', padding: '0', position: 'relative', zIndex: 5 }}>
      <h2 className="hero-handwritten" style={{ position: 'relative', top: 'auto', left: 'auto', transform: 'none', width: '100%', textAlign: 'center', fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', marginBottom: '0.8rem' }}>The team behind the mission</h2>
      <p style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 1.3rem', color: 'rgba(0,0,0,0.75)' }}>
        This space is open to everyone who chooses to stand with this mission: companies, official bodies, communities, partners, media and students.
      </p>
      <PartnerRail groups={groups} />
      <div className="supporters-grid" style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'minmax(0, 520px)', justifyContent: 'center' }}>
        {volunteerHref && (
        <div className="supporters-card" style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '14px', padding: '0.8rem 1rem', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.15rem', color: '#000000' }}>Volunteer with the mission</h3>
          <p style={{ margin: '0 0 0.8rem', fontSize: '0.88rem', lineHeight: 1.5, color: 'rgba(0,0,0,0.7)' }}>Students and others who want to help: join the volunteer group on WhatsApp.</p>
          <a href={volunteerHref} target="_blank" rel="noopener noreferrer" style={{ color: '#f5c400', background: '#000', display: 'inline-block', padding: '0.35rem 1.4rem', borderRadius: '999px', fontWeight: 700, letterSpacing: '0.06em', fontSize: '0.95rem', textTransform: 'uppercase', textDecoration: 'none' }}>Join the volunteer group</a>
        </div>
        )}
      </div>
    </section>
  );
}
