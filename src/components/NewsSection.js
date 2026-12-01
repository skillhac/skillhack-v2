import Link from 'next/link';
import { newsData } from '@/data/newsData';

function NewsCard({ item }) {
  return (
    <div className="news-card">
      <div
        className="news-card-img"
        style={{ backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      ></div>
      <h4 className="news-card-title">{item.title}</h4>
      <p className="news-card-desc">{item.desc}</p>
      <Link href={item.url} target="_blank" rel="noopener noreferrer" className="news-card-btn" style={{ display: 'inline-block', textAlign: 'center', marginTop: 'auto' }}>
        {item.type === 'video' ? 'watch' : 'read more'}
      </Link>
    </div>
  );
}

export default function NewsSection() {
  const articles = newsData.filter((i) => i.type === 'article').slice(0, 2);
  const videos = newsData.filter((i) => i.type === 'video').slice(0, 2);

  return (
    <section id="news" className="news-section">
      <div
        className="hero-handwritten text-center news-section-title"
        style={{ position: 'relative', bottom: 'auto', width: '100%', marginBottom: '3rem' }}
      >
        In The News
      </div>

      <h3 className="news-group-title">Articles</h3>
      <div className="news-grid">
        {articles.map((item, i) => <NewsCard item={item} key={i} />)}
      </div>

      <h3 className="news-group-title" style={{ marginTop: '3rem' }}>Videos</h3>
      <div className="news-grid">
        {videos.map((item, i) => <NewsCard item={item} key={i} />)}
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
