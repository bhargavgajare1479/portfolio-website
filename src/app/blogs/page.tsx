import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blogs & Insights",
  description:
    "Technical articles and deep dives on systems engineering, XR optimization, and runtime performance.",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Blogs & Insights | Bhargav Gajare",
    description:
      "Technical articles and deep dives on systems engineering, XR optimization, and runtime performance.",
    url: "/blogs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogs & Insights | Bhargav Gajare",
    description:
      "Technical articles and deep dives on systems engineering, XR optimization, and runtime performance.",
  },
};

export default function BlogsPage() {
  return (
    <main className="flex-1 max-w-5xl mx-auto py-24 px-8 flex flex-col items-start w-full">
      <Link
        href="/"
        className="mb-8 text-base font-medium text-foreground/60 hover:text-foreground transition-colors"
      >
        ← Back to Home
      </Link>

      <h1 className="font-heading text-5xl font-bold mb-4 tracking-tight text-foreground">
        Blogs & Insights
      </h1>
      <p className="text-xl text-foreground/75 mb-12 max-w-3xl leading-relaxed font-normal">
        A place where there&apos;s no need to be formal
      </p>

      <div className="w-full py-16 px-8 sm:px-12 rounded-3xl border border-foreground/15 bg-foreground/[0.02] flex flex-col items-center text-center space-y-6">
        <span className="inline-block text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-accent text-accent-foreground font-bold">
          Coming Soon
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Technical Deep Dives Under Preparation!
        </h2>
        <p className="text-lg text-foreground/75 leading-relaxed font-normal max-w-xl">
          I am currently finalizing detailed articles on various interesting topics.
        </p>
      </div>
    </main>
  );
}
