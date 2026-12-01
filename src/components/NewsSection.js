import { newsData } from '@/data/newsData';
import { NewsCard } from '@/components/NewsExplorer';

export default function NewsSection() {
  const highlights = newsData.filter((item) => item.featured);

  return (
    <section id="news" className="news-section">
      <div
        className="hero-handwritten text-center news-section-title"
        style={{ position: 'relative', bottom: 'auto', width: '100%', marginBottom: '1rem' }}
      >
        In The News
      </div>

      <div className="news-grid news-page-grid">
        {highlights.map((item, i) => (
          <NewsCard item={item} key={i} />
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
