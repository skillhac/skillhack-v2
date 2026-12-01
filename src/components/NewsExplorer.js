'use client';

import { useState } from 'react';
import { newsData } from '@/data/newsData';

const INTERVIEW_URLS = [
  'WpzuXaZBmdg', // Aback Media interview
  '2-2pDwsSTzw', // Amrita News interview
  'happiesthealth.com/videos', // Happiest Health story video
];

const TALK_URLS = [
  'h8BwVrEkfB0', // Josh Talks Malayalam
  'YS-Z-8CzXqc', // my journey talk
];

const MAGAZINE_OUTLETS = ['The Week', 'Vanitha', 'Vikatan'];

function categoryOf(item) {
  if (item.type === 'article') {
    if (MAGAZINE_OUTLETS.some((o) => item.desc.includes(o))) return 'magazines';
    return 'articles';
  }
  if (INTERVIEW_URLS.some((k) => item.url.includes(k))) return 'interviews';
  if (TALK_URLS.some((k) => item.url.includes(k))) return 'talks';
  return 'videos';
}

const CATEGORIES = [
  { key: 'all', label: 'All coverage' },
  { key: 'articles', label: 'Articles' },
  { key: 'interviews', label: 'Interviews' },
  { key: 'talks', label: 'Talks' },
  { key: 'videos', label: 'Video stories' },
  { key: 'magazines', label: 'Magazines' },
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
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="news-card-btn" style={{ display: 'inline-block', textAlign: 'center', marginTop: 'auto' }}>
        {item.type === 'video' ? 'watch' : 'read more'}
      </a>
    </div>
  );
}

export default function NewsExplorer() {
  const [activeCat, setActiveCat] = useState('all');
  const [activeYear, setActiveYear] = useState(null);

  const itemsFor = (cat) => (cat === 'all' ? newsData : newsData.filter((i) => categoryOf(i) === cat));
  const yearsFor = (cat) => [...new Set(itemsFor(cat).filter((i) => i.year).map((i) => i.year))].sort((a, b) => b - a);

  const visible = activeYear ? itemsFor(activeCat).filter((i) => i.year === activeYear) : itemsFor(activeCat);
  const years = yearsFor(activeCat);
  const undated = visible.filter((i) => !i.year);

  const jumpTo = (year) => {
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
            role="button"
            tabIndex={0}
            aria-pressed={activeCat === c.key}
            className={`news-cat-box ${activeCat === c.key ? 'active' : ''}`}
            onMouseEnter={() => { setActiveCat(c.key); setActiveYear(null); }}
            onClick={() => { setActiveCat(c.key); setActiveYear(null); }}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveCat(c.key); setActiveYear(null); } }}
          >
            <span className="news-cat-name">{c.label}</span>
            <span className="news-cat-count">{itemsFor(c.key).length}</span>
          </div>
        ))}
      </div>

      <div className="news-year-bar">
        <span className="news-year-label">{CATEGORIES.find((c) => c.key === activeCat).label}</span>
        {years.map((y) => (
          <button
            key={y}
            className={`news-year ${activeYear === y ? 'active' : ''}`}
            onMouseEnter={() => setActiveYear(y)}
            onClick={() => setActiveYear(y)}
          >
            {y}
          </button>
        ))}
      </div>

      <div className="news-wall">
        {(activeYear ? [activeYear] : years).map((y) => (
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
              <span className="news-year-big">More stories</span>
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
