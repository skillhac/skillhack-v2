import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsExplorer from "@/components/NewsExplorer";
import { newsCounts } from "@/data/newsData";

export default function NewsPage() {
  const c = newsCounts();
  return (
    <>
      <Navbar />
      <main className="news-page-main">
        <div className="news-page-header-row" style={{ paddingTop: '8rem' }}>
          <div className="news-page-title-wrap">
            <h1 className="news-page-title">News & Articles</h1>
            <p className="news-page-subtitle">Stories from my journey</p>
          </div>
          <p className="news-counter-line">
            {c.stories} stories. {c.outlets} outlets. {c.from} to {c.to}.
          </p>
        </div>
        <NewsExplorer />
      </main>
      <Footer />
    </>
  );
}
