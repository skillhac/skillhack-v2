import { Bricolage_Grotesque, Poppins, Covered_By_Your_Grace, Urbanist } from "next/font/google";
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

const urbanist = Urbanist({
  variable: "--font-old-head",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata = {
  title: "Syam Kumar – A Life Above Limits",
  description:
    "From 16 surgeries to setting a world record. Support Syam Kumar in becoming the first person to fly a wingsuit from 41,000 ft with a prosthetic leg.",
  icons: {
    icon: "/images/let-him-fly-logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${bricolage.variable} ${poppins.variable} ${coveredByYourGrace.variable} ${urbanist.variable}`}
      >
        <Loader />
        <Navbar />
        <SocialStrip />
        {children}
      </body>
    </html>
  );
}
