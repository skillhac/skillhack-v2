export default function SupportersSection() {
  const groups = [
    ["Sponsors", "Private and international companies that stand with the mission."],
    ["Official endorsements", "Government and official bodies: seals, logos and letters of endorsement."],
    ["Communities", "Local and international communities walking this road with me."],
    ["Partners", "Organisations and community partners who work with the mission."],
    ["Media partners", "Press, channels and creators who tell the story."],
    ["Student volunteers", "Students joining the mission as volunteers, through communities like MuLearn."],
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
      </div>
    </section>
  );
}
