import { seo } from "@/lib/seo";
export const metadata = seo({
  title: "My Journey | Syam Kumar S S",
  description:
    "The journey of Syam Kumar S S: born with spina bifida, 16 surgeries, a kidney transplant, and now a skydiver without a limb from India preparing for a wingsuit flight from 43,000 ft.",
  path: "/journey/",
});

export default function JourneyLayout({ children }) {
  return children;
}
