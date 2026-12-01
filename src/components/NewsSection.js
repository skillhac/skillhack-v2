import Link from 'next/link';
import { newsData } from '@/data/newsData';
import { NewsCard } from '@/components/NewsExplorer';
import { newsCounts } from '@/data/newsData';

export default function NewsSection() {
  const c = newsCounts();
  const newest = newsData.filter((i) => i.year).sort((a, b) => b.year - a.year).slice(0, 4);

  return (
    <section id="news" className="news-section">
      <div
        className="hero-handwritten text-center news-section-title"
        style={{ position: 'relative', bottom: 'auto', width: '100%', marginBottom: '1rem' }}
      >
        In The News
      </div>

      <p className="news-counter-line text-center" style={{ marginBottom: '3rem' }}>
        {c.stories} stories. {c.outlets} outlets. {c.from} to {c.to}.
      </p>

      <div className="news-grid">
        {newest.map((item, i) => <NewsCard item={item} key={i} />)}
      </div>

      <div className="news-actions text-center mt-12 mb-8 flex gap-4 justify-center">
        <Link href="/news">
          <button className="btn-fund">view more</button>
        </Link>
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
