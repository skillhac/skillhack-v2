import { Bricolage_Grotesque, Poppins, Covered_By_Your_Grace } from "next/font/google";
import "./globals.css";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import SocialStrip from "@/components/SocialStrip";

const bricolage = Bricolage_Grotesque({
  variable: "--font-head",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const coveredByYourGrace = Covered_By_Your_Grace({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "400",
});

export const metadata = {
  title: "Syam Kumar S S | India's First Para Skydiver",
  description:
    "Syam Kumar S S is India's first para skydiver, a world record holder and TEDx speaker. Born with spina bifida, he survived 16 surgeries and a kidney transplant. Now he is preparing to fly a wingsuit from 41,000 ft on a prosthetic leg.",
  metadataBase: new URL("https://skillhac.com"),
  alternates: { canonical: "https://skillhac.com/" },
  openGraph: {
    title: "Syam Kumar S S | India's First Para Skydiver",
    description:
      "World record holder and TEDx speaker. Born with spina bifida, 16 surgeries, a kidney transplant. Now preparing to fly a wingsuit from 41,000 ft on a prosthetic leg.",
    url: "https://skillhac.com",
    siteName: "Syam Kumar S S",
    type: "website",
    images: [
      {
        url: "/images/highlight-image.png",
        width: 1200,
        height: 1200,
        alt: "Syam Kumar S S, India's first para skydiver",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syam Kumar S S | India's First Para Skydiver",
    description:
      "World record holder and TEDx speaker preparing to fly a wingsuit from 41,000 ft on a prosthetic leg.",
    images: ["/images/highlight-image.png"],
  },
  icons: {
    icon: "/images/let-him-fly-logo.png",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Syam Kumar S S",
  alternateName: "Syam Kumar",
  description:
    "Indian para skydiver, world record holder and TEDx speaker. Born with spina bifida, survived 16 surgeries and a kidney transplant, and now preparing to fly a wingsuit from 41,000 ft on a prosthetic leg.",
  url: "https://skillhac.com",
  image: "https://skillhac.com/images/highlight-image.png",
  jobTitle: "Para Skydiver",
  nationality: "Indian",
  sameAs: [
    "https://www.youtube.com/@skillhac",
    "https://www.instagram.com/skillhac/",
    "https://www.linkedin.com/in/syam-kumar-s-s-016279266",
    "https://tedxkanke.com/events/anEraofAI.html",
    "https://www.theweek.in/health/cover/2024/07/27/youngest-person-to-skydive-solo-with-a-prosthetic-leg-syamkumar-s-s.html",
    "https://www.newindianexpress.com/cities/kochi/2025/Jan/17/skys-the-limit-2",
    "https://www.onmanorama.com/lifestyle/health/2024/08/01/syam-kumar-sky-diving-record-physical-disabilities.html",
    "https://www.mathrubhumi.com/lifestyle/features/shyam-kumar-inspiring-journey-disability-adventure-g50m5uiz",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${bricolage.variable} ${poppins.variable} ${coveredByYourGrace.variable}`}
      >
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' https: data:; font-src 'self'; media-src 'self'; connect-src 'self' https://public.api.bsky.app https://formsubmit.co; frame-src https://www.youtube.com https://www.youtube-nocookie.com; form-action 'self' https://formsubmit.co; base-uri 'self'; object-src 'none'; upgrade-insecure-requests"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Loader />
        <Navbar />
        <SocialStrip />
        {children}
      </body>
    </html>
  );
}
