import { DashboardShell } from "@/components/shared/Sidebar/DashboardShell";

export default function HrmRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <DashboardShell>{children}</DashboardShell>;
}
