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
    "Baton Ignite 2027 is a two-day Artificial Intelligence and Machine Learning hackathon for final-year BCA, B.E., B.Tech, MCA, and M.Tech students organized by Ideator Club, GECT, sponsored by Baton Systems.",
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
