import {
  Barlow,
  Chakra_Petch,
  EB_Garamond,
  JetBrains_Mono,
} from "next/font/google";

const displayFont = Chakra_Petch({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-fuse-display",
});

const bodyFont = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fuse-body",
});

const editorialFont = EB_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fuse-editorial",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-fuse-mono",
});

export const metadata = {
  title: "Baton Ignite 2027 — AI & ML Hackathon | Ideator GECT",
  description:
    "Baton Ignite 2027 is a two-day Artificial Intelligence and Machine Learning hackathon for final-year BE, BTech, BCA, MCA, and MTech students organized by Ideator Club, GECT, sponsored by Baton Systems.",
  keywords: [
    "Baton Ignite",
    "Baton Ignite 2027",
    "AI ML Hackathon",
    "Ideator GECT",
    "Baton Systems",
    "GEC Thrissur",
  ],
  openGraph: {
    title: "Baton Ignite 2027 — AI & ML Hackathon | Ideator GECT",
    description:
      "Two-day AI and ML hackathon presented by Ideator Club GECT and sponsored by Baton Systems.",
    type: "website",
    images: [
      {
        url: "/assets/baton-ignite/baton-ignite-logo.png",
        alt: "Baton Ignite 2027",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baton Ignite 2027 — AI & ML Hackathon | Ideator GECT",
    description:
      "Two-day AI and ML hackathon presented by Ideator Club GECT and sponsored by Baton Systems.",
    images: ["/assets/baton-ignite/baton-ignite-logo.png"],
  },
};

export default function BatonIgniteLayout({ children }) {
  return (
    <div
      className={`${displayFont.variable} ${bodyFont.variable} ${editorialFont.variable} ${monoFont.variable}`}
    >
      {children}
    </div>
  );
}
