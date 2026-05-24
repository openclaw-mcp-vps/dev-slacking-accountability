import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevAccountable – Anonymous Accountability for Developers",
  description: "Anonymous peer accountability groups and productivity tracking for developers struggling with motivation. Stop slacking, start shipping."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="20d67376-3f38-4570-851e-9f8300db436c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
