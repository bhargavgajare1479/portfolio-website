import type { Metadata } from "next";
import { ibmPlexSerif } from "@/fonts";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bhargav Gajare | XR, Runtime & Systems Engineer",
    template: "%s | Bhargav Gajare",
  },
  description:
    "Portfolio of Bhargav Gajare — XR, Unity, runtime and systems engineer specializing in low-level performance, spatial computing architectures, standalone VR optimization, and full-stack web applications.",
  keywords: [
    "Bhargav Gajare",
    "XR Engineer",
    "Unity Developer",
    "Systems Engineer",
    "Spatial Computing",
    "Virtual Reality",
    "Full Stack Developer",
    "Next.js",
    "C#",
    "Low-Level Systems",
    "Graphics Optimization",
  ],
  authors: [{ name: "Bhargav Gajare" }],
  creator: "Bhargav Gajare",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Bhargav Gajare",
    title: "Bhargav Gajare | XR, Runtime & Systems Engineer",
    description:
      "Explore projects, architecture case studies, and engineering achievements across spatial computing and systems programming.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhargav Gajare | XR, Runtime & Systems Engineer",
    description:
      "Explore projects, architecture case studies, and engineering achievements across spatial computing and systems programming.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Bhargav Gajare",
    url: SITE_URL,
    jobTitle: "XR, Runtime & Systems Engineer",
    sameAs: [
      "https://github.com/bhargavgajare1479",
      "https://linkedin.com/in/bhargavsg",
    ],
    knowsAbout: [
      "Spatial Computing",
      "Unity",
      "OpenXR",
      "Systems Engineering",
      "Next.js",
      "Full Stack Web Development",
    ],
  };

  return (
    <html
      lang="en"
      className={`${ibmPlexSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className={`${ibmPlexSerif.className} min-h-full flex flex-col font-serif`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SmoothScroll>
            <Header />
            <div className="flex-1 flex flex-col">
              {children}
            </div>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
