import { seo } from "@/lib/seo";
export const metadata = seo({
  title: "My Journey | Syam Kumar S S",
  description:
    "The journey of Syam Kumar S S: born with spina bifida, 16 surgeries, a kidney transplant, and now India's first para skydiver preparing for a wingsuit flight from 41,000 ft.",
  path: "/journey/",
});

export default function JourneyLayout({ children }) {
  return children;
}
