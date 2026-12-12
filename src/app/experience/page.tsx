import type { Metadata } from "next";
import Link from "next/link";
import { ExperienceContent } from "@/components/ExperienceContent";

export const metadata: Metadata = {
  title: "Experience & Leadership",
  description:
    "Engineering work history, technical seminars, XR workshops, and leadership roles by Bhargav Gajare.",
  alternates: {
    canonical: "/experience",
  },
  openGraph: {
    title: "Experience & Leadership | Bhargav Gajare",
    description:
      "Engineering work history, technical seminars, XR workshops, and leadership roles by Bhargav Gajare.",
    url: "/experience",
  },
  twitter: {
    card: "summary_large_image",
    title: "Experience & Leadership | Bhargav Gajare",
    description:
      "Engineering work history, technical seminars, XR workshops, and leadership roles by Bhargav Gajare.",
  },
};

export default function ExperiencePage() {
  return (
    <main className="flex-1 max-w-6xl mx-auto py-24 px-8 flex flex-col items-start w-full">
      <Link
        href="/"
        className="mb-8 text-base font-medium text-zinc-500 hover:text-black dark:hover:text-white transition-colors"
      >
        ← Back to Home
      </Link>

      <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-zinc-100">Experience & Leadership</h1>
      <p className="text-lg sm:text-xl font-normal text-zinc-700 dark:text-zinc-400 mb-12 max-w-3xl leading-relaxed">
        Explore my engineering work history across internships and full-time roles, alongside technical seminars, workshops, and faculty development programs.
      </p>

      <ExperienceContent />
    </main>
  );
}
