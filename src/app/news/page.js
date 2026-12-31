import { seo } from "@/lib/seo";
export const metadata = seo({
  title: "In the News | Syam Kumar S S",
  description:
    "Press coverage of Syam Kumar S S, a skydiver without a limb from India: articles, interviews, talks and video stories from 2018 to today.",
  path: "/news/",
});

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
            <p className="news-page-subtitle">In their words, not mine</p>
          </div>
          <p className="news-counter-line">
            {c.stories} stories, {c.outlets} outlets, from {c.from} to today.
          </p>
        </div>
        <NewsExplorer />
      </main>
      <Footer />
    </>
  );
}
