import { newsData } from '@/data/newsData';
import { NewsCard } from '@/components/NewsExplorer';

export default function NewsSection() {
  const highlights = newsData.filter((item) => item.featured);
  const years = [...new Set(highlights.filter((i) => i.year).map((i) => i.year))].sort((a, b) => b - a);

  return (
    <section id="news" className="news-section">
      <div
        className="hero-handwritten text-center news-section-title"
        style={{ position: 'relative', bottom: 'auto', width: '100%', marginBottom: '1rem' }}
      >
        In The News
      </div>

      <div className="news-wall">
        {years.map((y) => (
          <section key={y} id={`home-news-year-${y}`} className="news-year-group">
            <header className="news-year-header">
              <span className="news-year-big">{y}</span>
              <span className="news-year-count">{highlights.filter((i) => i.year === y).length} {highlights.filter((i) => i.year === y).length === 1 ? 'story' : 'stories'}</span>
            </header>
            {y === 2026 && (
              <div className="news-replies" style={{ margin: '0 auto 1.5rem', maxWidth: 900, padding: '0 1rem' }}>
                <p style={{ fontWeight: 700, marginBottom: '0.5rem' }}>
                  Replies to my enquiries so far (conversations only, nothing agreed)
                </p>
                <ul style={{ listStyle: 'disc', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
                  <li><strong>Hurricane Factory Berlin:</strong> replied that they offer adaptive indoor skydiving and coaching, including for flyers with prosthetic limbs, and passed my message to the owner for a fuller reply.</li>
                  <li><strong>Wingsuit.cloud (Osky):</strong> replied with general guidance on readiness for a wingsuit first flight course.</li>
                  <li><strong>Skydiving Thailand:</strong> replied to my wingsuit pathway enquiry.</li>
                  <li><strong>Dan Darby, Arcus Flight:</strong> replied and is open to talking about wingsuit coaching.</li>
                </ul>
              </div>
            )}
            <div className="news-grid news-page-grid">
              {highlights.filter((i) => i.year === y).map((item, i) => (
                <NewsCard item={item} key={i} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="news-actions text-center mt-12 mb-8 flex gap-4 justify-center">
        <a href="/news/">
          <button className="btn-outline-dark">See all coverage</button>
        </a>
        <a
          href="https://buymeacoffee.com/skillhace"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="btn-outline-dark" style={{ borderColor: 'var(--yellow)' }}>Fuel my dream</button>
        </a>
      </div>
    </section>
  );
}
