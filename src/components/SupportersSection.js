// PLACEHOLDER: set the public WhatsApp number here, digits only with country code (example format: 911234567890). Leave empty until Syam confirms the number.
const VOLUNTEER_WHATSAPP_NUMBER = "";
const VOLUNTEER_MESSAGE = "I want to volunteer with the mission";

export default function SupportersSection() {
  const volunteerHref = VOLUNTEER_WHATSAPP_NUMBER
    ? `https://wa.me/${VOLUNTEER_WHATSAPP_NUMBER}?text=${encodeURIComponent(VOLUNTEER_MESSAGE)}`
    : null;
  const groups = [
    ["Sponsors", "Private and international companies that stand with the mission."],
    ["Official endorsements", "Government and official bodies: seals, logos and letters of endorsement."],
    ["Communities", "Local and international communities walking this road with me."],
    ["Partners", "Organisations and community partners who work with the mission."],
    ["Media partners", "Press, channels and creators who tell the story."],
    ["Prosthetics and engineering partners", "Makers of limbs, harnesses and flight gear who build with the mission."],
    ["Coaching and performance team", "Coaches, tunnel instructors, therapists and trainers behind each jump."],
    ["Foundations and charities", "Foundations and charities that back the mission and the people it serves."],
    ["Gear and technology partners", "Parachute, wingsuit, oxygen, tunnel and tech partners who equip the mission."],
    ["Medical and research partners", "Hospitals, doctors and universities who study and safeguard the flight."],
  ];
  return (
    <section className="supporters-section" style={{ maxWidth: '1100px', margin: '0 auto 3rem', padding: '0 1.5rem', position: 'relative', zIndex: 5 }}>
      <h2 className="hero-handwritten" style={{ position: 'relative', top: 'auto', left: 'auto', transform: 'none', width: '100%', textAlign: 'center', fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', marginBottom: '0.8rem' }}>Who stands with me</h2>
      <p style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 1.3rem', color: 'rgba(0,0,0,0.75)' }}>
        This space is open to everyone who chooses to stand with this mission: companies, official bodies, communities, partners, media and students.
      </p>
      <div className="supporters-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.9rem' }}>
        {groups.map(([t, d]) => (
          <div key={t} className="supporters-card" style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '14px', padding: '0.8rem 1rem', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
            <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.15rem', color: '#000000' }}>{t}</h3>
            <p style={{ margin: '0 0 0.6rem', fontSize: '0.88rem', lineHeight: 1.5, color: 'rgba(0,0,0,0.7)' }}>{d}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.6rem' }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ height: '44px', border: '1.5px dashed rgba(0,0,0,0.3)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.72rem', color: 'rgba(0,0,0,0.45)', textAlign: 'center', padding: '0.2rem' }}>Logo space</div>
              ))}
            </div>
          </div>
        ))}
        <div className="supporters-card" style={{ gridColumn: 'span 2', background: '#ffffff', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '14px', padding: '0.8rem 1rem', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.15rem', color: '#000000' }}>Volunteer with the mission</h3>
          <p style={{ margin: '0 0 0.8rem', fontSize: '0.88rem', lineHeight: 1.5, color: 'rgba(0,0,0,0.7)' }}>Students and others who want to help: message me on WhatsApp.</p>
          <a href={volunteerHref || "#volunteer-number-pending"} {...(volunteerHref ? { target: "_blank", rel: "noopener noreferrer" } : {})} style={{ color: '#f5c400', background: '#000', display: 'inline-block', padding: '0.35rem 1.4rem', borderRadius: '999px', fontWeight: 700, letterSpacing: '0.06em', fontSize: '0.95rem', textTransform: 'uppercase', textDecoration: 'none' }}>Volunteer on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
