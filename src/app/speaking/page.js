import { seo } from "@/lib/seo";
import SpeakingClient from "@/components/SpeakingClient";

export const metadata = seo({
  title: "Book Syam Kumar S S | Speaking",
  description:
    "Book Syam Kumar S S, a skydiver without a limb from India and TEDx speaker, for your event. Talks on courage, resilience, and what is still possible.",
  path: "/speaking/",
});

export default function SpeakingPage() {
  return <SpeakingClient />;
}
