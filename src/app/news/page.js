export const metadata = {
  title: "In the News | Syam Kumar S S",
  description:
    "Press coverage of Syam Kumar S S, India's first para skydiver: articles, interviews, talks and video stories from 2018 to today.",
  openGraph: {
    title: "In the News | Syam Kumar S S",
    description:
      "Articles, interviews, talks and video stories about India's first para skydiver.",
    url: "https://skillhac.com/news",
  },
};

import Footer from "@/components/Footer";
import NewsExplorer from "@/components/NewsExplorer";
import { newsCounts } from "@/data/newsData";

export default function NewsPage() {
  const c = newsCounts();
  return (
    <>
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
