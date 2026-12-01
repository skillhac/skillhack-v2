import { seo } from "@/lib/seo";
export const metadata = seo({
  title: "Learn With Me | Syam Kumar S S",
  description:
    "Learn skydiving, paragliding and adventure sports with Syam Kumar S S, India's first para skydiver and licensed skydiver.",
  path: "/learn/",
});

export default function LearnLayout({ children }) {
  return children;
}
