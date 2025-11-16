import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Hey!!! 👋🏼",
  description:
    "Building scalable systems and elegant interfaces. DevOps engineer and full-stack developer with expertise in cloud infrastructure, CI/CD, and modern web technologies.",
  keywords: [
    "DevOps",
    "Software Engineer",
    "Cloud Infrastructure",
    "CI/CD",
    "Full Stack Developer",
    "React",
    "Node.js",
    "AWS",
    "Kubernetes",
  ],
  authors: [{ name: "Rolando Cepeda" }],
  creator: "Rolando Cepeda",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rolandocepeda.dev",
    title: "Rolando Cepeda - DevOps Engineer & Software Engineer",
    description:
      "Building scalable systems and elegant interfaces. DevOps engineer and full-stack developer with expertise in cloud infrastructure, CI/CD, and modern web technologies.",
    siteName: "Rolando Cepeda",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rolando Cepeda - DevOps Engineer & Software Engineer",
    description:
      "Building scalable systems and elegant interfaces. DevOps engineer and full-stack developer with expertise in cloud infrastructure, CI/CD, and modern web technologies.",
    creator: "@rolandocepeda",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-site-verification",
  },
};
