import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-fuse-display",
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fuse-body",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-fuse-mono",
});

export const metadata = {
  title: "Baton Ignite 2027 — AI & ML Hackathon | Ideator GECT",
  description:
    "Baton Ignite 2027 is a two-day Artificial Intelligence and Machine Learning hackathon for 3rd and 4th year students organized by Ideator Club, GECT, sponsored by Baton Systems.",
};

export default function BatonIgniteLayout({ children }) {
  return (
    <div
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      {children}
    </div>
  );
}
