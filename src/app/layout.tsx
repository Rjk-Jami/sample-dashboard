import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atmosphere · Multi-Theme Glassmorphic Climate Dashboard",
  description:
    "Interactive glassmorphism climate & analytics dashboard with switchable color themes, climate clock, anomaly timelines, rankings, and varied data visualizations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
