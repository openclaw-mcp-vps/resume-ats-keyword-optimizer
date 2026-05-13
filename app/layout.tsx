import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ResumeATS - ATS Keyword Optimizer for Job Seekers",
  description: "Analyze job descriptions and optimize your resume for ATS systems with AI-powered keyword density scoring. Land more interviews.",
  keywords: "ATS resume optimizer, keyword optimization, job application, resume scanner, ATS friendly resume",
  openGraph: {
    title: "ResumeATS - ATS Keyword Optimizer",
    description: "AI-powered resume keyword optimization for ATS systems. Get more interviews.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fa06de46-a457-4f31-b977-5c5b69e1acbd"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
