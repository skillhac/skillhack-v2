// Shared SEO bits so every page carries canonical, OG url/image and Twitter card consistently.
const IMG = {
  url: "/images/highlight-image.png",
  width: 1200,
  height: 1200,
  alt: "Syam Kumar S S, India's first para skydiver",
};

export function seo({ title, description, path }) {
  const url = `https://skillhac.com${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Syam Kumar S S", type: "website", images: [IMG] },
    twitter: { card: "summary_large_image", title, description, images: [IMG.url] },
  };
}
