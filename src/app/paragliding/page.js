import { seo } from "@/lib/seo";
import SkydiveClient from "@/components/SkydiveClient";

export const metadata = seo({
  title: "Paragliding | Places to fly",
  description:
    "Paragliding places listed by town, with a map. Syam Kumar S S is a paragliding pilot. Training and flying stay with licensed schools and instructors.",
  path: "/paragliding/",
});

export default function ParaglidingPage() {
  return <SkydiveClient initialTab="paragliding" />;
}
