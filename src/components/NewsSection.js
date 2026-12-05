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
