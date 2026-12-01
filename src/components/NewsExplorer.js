'use client';

import { useState } from 'react';
import Link from 'next/link';
import { newsData } from '@/data/newsData';

export function NewsCard({ item }) {
  return (
    <div className="news-card">
      <div
        className="news-card-img"
        style={{ backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <span className="news-tag">{item.type === 'video' ? 'Video' : 'Article'}</span>
      </div>
      <h4 className="news-card-title">{item.title}</h4>
      <p className="news-card-desc">{item.desc}</p>
      <Link href={item.url} target="_blank" rel="noopener noreferrer" className="news-card-btn" style={{ display: 'inline-block', textAlign: 'center', marginTop: 'auto' }}>
        {item.type === 'video' ? 'watch' : 'read more'}
      </Link>
    </div>
  );
}

export default function NewsExplorer() {
  const years = [...new Set(newsData.filter((i) => i.year).map((i) => i.year))].sort((a, b) => b - a);
  const undatedVideos = newsData.filter((i) => i.type === 'video' && !i.year);
  const [active, setActive] = useState(years[0]);

  const items = active === 'videos'
    ? undatedVideos
    : newsData.filter((i) => i.year === active);

  return (
    <>
      <div className="news-pill-bar">
        {years.map((y) => (
          <button
            key={y}
            className={`news-pill ${active === y ? 'active' : ''}`}
            onClick={() => setActive(y)}
          >
            {y}
          </button>
        ))}
        <button
          className={`news-pill ${active === 'videos' ? 'active' : ''}`}
          onClick={() => setActive('videos')}
        >
          More videos
        </button>
      </div>
      <div className="news-grid news-page-grid">
        {items.map((item, i) => (
          <NewsCard item={item} key={i} />
        ))}
      </div>
    </>
  );
}
