import { seo } from "@/lib/seo";
import SkydiveClient from "@/components/SkydiveClient";

export const metadata = seo({
  title: "Overcome Your Fear | Skydiving Enquiries",
  description:
    "Skydiving enquiries with Syam Kumar S S, a skydiver without a limb from India. He is not an instructor. Training is by licensed instructors at licensed dropzones. No fixed price or dates yet.",
  path: "/skydive/",
});

export default function SkydivePage() {
  return <SkydiveClient />;
}
