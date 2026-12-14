import { Bricolage_Grotesque, Plus_Jakarta_Sans, Covered_By_Your_Grace } from "next/font/google";
import "./globals.css";
import Loader from "@/components/Loader";
import SwRegister from "@/components/SwRegister";
import Navbar from "@/components/Navbar";
import SocialStrip from "@/components/SocialStrip";

const bricolage = Bricolage_Grotesque({
  variable: "--font-head",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const poppins = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

const coveredByYourGrace = Covered_By_Your_Grace({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

export const metadata = {
  title: "Syam Kumar S S | Para Skydiver from India",
  description:
    "Syam Kumar S S is a para skydiver from India, an International Book of Records entry holder and TEDx speaker. Born with spina bifida, he survived 16 surgeries and a kidney transplant. Now he is preparing to fly a wingsuit from 43,000 ft on a prosthetic leg.",
  metadataBase: new URL("https://skillhac.com"),
  alternates: { canonical: "https://skillhac.com/" },
  openGraph: {
    title: "Syam Kumar S S | Para Skydiver from India",
    description:
      "International Book of Records entry holder and TEDx speaker. Born with spina bifida, 16 surgeries, a kidney transplant. Now preparing to fly a wingsuit from 43,000 ft on a prosthetic leg.",
    url: "https://skillhac.com",
    siteName: "Syam Kumar S S",
    type: "website",
    images: [
      {
        url: "/images/highlight-image.png",
        width: 713,
        height: 889,
        alt: "Syam Kumar S S, a para skydiver from India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syam Kumar S S | Para Skydiver from India",
    description:
      "International Book of Records entry holder and TEDx speaker preparing to fly a wingsuit from 43,000 ft on a prosthetic leg.",
    images: ["/images/highlight-image.png"],
  },
  icons: {
    // 14 Dec: one mark everywhere, the yellow disc with the bird (his line). Every size is
    // generated from /icon-512.png, never upscaled from a small one.
    icon: [
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-144.png", sizes: "144x144", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Syam Kumar S S",
  alternateName: "Syam Kumar",
  description:
    "Indian para skydiver, International Book of Records entry holder and TEDx speaker. Born with spina bifida, survived 16 surgeries and a kidney transplant, and now preparing to fly a wingsuit from 43,000 ft on a prosthetic leg.",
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
          content="default-src 'self'; script-src 'self' 'unsafe-inline' https://translate.google.com https://translate.googleapis.com https://translate-pa.googleapis.com https://www.gstatic.com; style-src 'self' 'unsafe-inline' https://www.gstatic.com https://translate.googleapis.com https://fonts.googleapis.com; img-src 'self' https: data:; font-src 'self' https://fonts.gstatic.com; media-src 'self' blob:; connect-src 'self' https://translate.googleapis.com  https://translate-pa.googleapis.com https://translate.google.com https://public.api.bsky.app https://api.web3forms.com https://nominatim.openstreetmap.org https://photon.komoot.io; frame-src 'self' https://translate.google.com https://www.youtube.com https://www.youtube-nocookie.com; form-action 'self' https://api.web3forms.com; base-uri 'self'; object-src 'none'; upgrade-insecure-requests"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(window.top!==window.self){var h=function(){var s=document.createElement("style");s.textContent="html{display:none!important}";document.head.appendChild(s)};h();window.top.location.replace(window.self.location.href)}}catch(e){var s=document.createElement("style");s.textContent="html{display:none!important}";document.head.appendChild(s)}',
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              'setTimeout(function(){if(window.__hyd)return;var l=document.getElementById("loader");if(l)l.style.display="none";document.body.style.overflow=""},Math.max(0,29000-Math.round(performance.now())));',
          }}
        />
        <SwRegister />
        <Loader />
        <Navbar />
        <SocialStrip />
        {children}
      </body>
    </html>
  );
}
