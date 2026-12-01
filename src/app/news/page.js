import Footer from "@/components/Footer";
import Link from "next/link";
import { newsData } from "@/data/newsData";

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

export default function NewsPage() {
  const articles = newsData.filter((i) => i.type === 'article');
  const videos = newsData.filter((i) => i.type === 'video');
  const years = [...new Set(articles.map((a) => a.year))].sort((a, b) => b - a);

  return (
    <>
      <main className="news-page-main">
        <div className="news-page-header-row" style={{ paddingTop: '3rem' }}>
          <div className="news-page-title-wrap">
            <h1 className="news-page-title">News & Articles</h1>
            <p className="news-page-subtitle">Stories from my journey</p>
          </div>
          <p className="news-page-desc">
            Media coverage, interviews, and videos from the journey so far. Newest first.
          </p>
        </div>

        <h2 className="news-group-title">Articles</h2>
        {years.map((year) => (
          <div key={year}>
            <h3 className="news-year-label">{year}</h3>
            <div className="news-grid news-page-grid">
              {articles.filter((a) => a.year === year).map((item, i) => (
                <NewsCard item={item} key={i} />
              ))}
            </div>
          </div>
        ))}

        <h2 className="news-group-title" style={{ marginTop: '4rem' }}>Videos</h2>
        <div className="news-grid news-page-grid">
          {videos.map((item, i) => (
            <NewsCard item={item} key={i} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
