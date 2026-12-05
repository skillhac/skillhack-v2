import { seo } from "@/lib/seo";
export const metadata = seo({
  title: "Learn With Me | Syam Kumar S S",
  description:
    "Learn skydiving, paragliding and adventure sports with Syam Kumar S S, a para skydiver and B licence skydiver from India.",
  path: "/learn/",
});

export default function LearnLayout({ children }) {
  return children;
}
