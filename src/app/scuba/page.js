import { seo } from "@/lib/seo";
import SkydiveClient from "@/components/SkydiveClient";

export const metadata = seo({
  title: "Scuba diving | Places to dive",
  description:
    "Scuba diving places listed by town, with a map. Training and diving stay with licensed dive centres and instructors.",
  path: "/scuba/",
});

export default function ScubaPage() {
  return <SkydiveClient initialTab="scuba" />;
}
