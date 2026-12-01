'use client';

import { useState } from 'react';
import Link from 'next/link';
import { newsData } from '@/data/newsData';

const INTERVIEW_URLS = [
  'h8BwVrEkfB0', // Josh Talks Malayalam
  'WpzuXaZBmdg', // Aback Media interview
  'YS-Z-8CzXqc', // my journey talk
  'happiesthealth.com/videos', // Happiest Health story video
];

function categoryOf(item) {
  if (item.type === 'article') return 'articles';
  if (INTERVIEW_URLS.some((k) => item.url.includes(k))) return 'talks';
  return 'videos';
}

const CATEGORIES = [
  { key: 'all', label: 'All stories' },
  { key: 'articles', label: 'Articles' },
  { key: 'talks', label: 'Interviews & Talks' },
  { key: 'videos', label: 'Video stories' },
];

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
  const [activeCat, setActiveCat] = useState('all');
  const [openCat, setOpenCat] = useState(null); // which box shows its years (mobile tap / fallback)

  const itemsFor = (cat) => cat === 'all' ? newsData : newsData.filter((i) => categoryOf(i) === cat);
  const yearsFor = (cat) => [...new Set(itemsFor(cat).filter((i) => i.year).map((i) => i.year))].sort((a, b) => b - a);

  const visible = itemsFor(activeCat);
  const years = yearsFor(activeCat);
  const undated = visible.filter((i) => !i.year);

  const jumpTo = (cat, year) => {
    setActiveCat(cat);
    setOpenCat(null);
    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById(year ? `news-year-${year}` : 'news-year-undated');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    });
  };

  return (
    <>
      <div className="news-cat-row">
        {CATEGORIES.map((c) => (
          <div
            key={c.key}
            className={`news-cat-box ${activeCat === c.key ? 'active' : ''}`}
            onMouseEnter={() => setOpenCat(c.key)}
            onMouseLeave={() => setOpenCat((o) => (o === c.key ? null : o))}
            onClick={() => setOpenCat((o) => (o === c.key ? null : c.key))}
          >
            <span className="news-cat-name">{c.label}</span>
            <span className="news-cat-count">{itemsFor(c.key).length}</span>
            <div className={`news-cat-years ${openCat === c.key ? 'open' : ''}`}>
              <span className="news-cat-years-label">by year</span>
              <div className="news-cat-years-pills">
                {yearsFor(c.key).map((y) => (
                  <button
                    key={y}
                    className="news-pill"
                    onClick={(e) => { e.stopPropagation(); jumpTo(c.key, y); }}
                  >
                    {y}
                  </button>
                ))}
                {itemsFor(c.key).some((i) => !i.year) && (
                  <button
                    className="news-pill"
                    onClick={(e) => { e.stopPropagation(); jumpTo(c.key, null); }}
                  >
                    more
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="news-wall">
        {years.map((y) => (
          <section key={y} id={`news-year-${y}`} className="news-year-group">
            <header className="news-year-header">
              <span className="news-year-big">{y}</span>
              <span className="news-year-count">{visible.filter((i) => i.year === y).length} {visible.filter((i) => i.year === y).length === 1 ? 'story' : 'stories'}</span>
            </header>
            <div className="news-grid news-page-grid">
              {visible.filter((i) => i.year === y).map((item, i) => (
                <NewsCard item={item} key={i} />
              ))}
            </div>
          </section>
        ))}
        {undated.length > 0 && (
          <section id="news-year-undated" className="news-year-group">
            <header className="news-year-header">
              <span className="news-year-big">More videos</span>
              <span className="news-year-count">{undated.length} stories</span>
            </header>
            <div className="news-grid news-page-grid">
              {undated.map((item, i) => (
                <NewsCard item={item} key={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
