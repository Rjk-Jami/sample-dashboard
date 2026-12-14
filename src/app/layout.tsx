import type { Metadata } from "next";
import { ShellProvider } from "@/store/useShellStore";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pakiza HRIS · Glassmorphic HRM & Custom Dashboard Suite",
  description:
    "Multi-theme glassmorphism HRIS platform featuring 30 HRM domains, Custom Dashboard Maker, Self-Service My Dashboard, and multi-chart analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>
        <ShellProvider>{children}</ShellProvider>
      </body>
    </html>
  );
}
