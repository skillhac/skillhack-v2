import { seo } from "@/lib/seo";
import SkydiveClient from "@/components/SkydiveClient";

export const metadata = seo({
  title: "Overcome Your Fear | Luxury Skydiving Course in India",
  description:
    "Overcome Your Fear: a luxury skydiving course in India with Syam Kumar S S, India's first para skydiver. Skydiving license training, wind tunnel, calisthenics, and a residential programme in Russia. Two batches a year, twenty students per batch.",
  path: "/skydive/",
});

export default function SkydivePage() {
  return <SkydiveClient />;
}
