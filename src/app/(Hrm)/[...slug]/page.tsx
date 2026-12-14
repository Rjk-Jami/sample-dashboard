import Link from "next/link";
import { ArrowUpRight, FolderKanban } from "lucide-react";
import { HRM_DOMAINS, formatRouteTitle } from "@/config/hrmDomains";
import { PageHeader } from "@/components/reusable/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function HrmDomainRoutePage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const pathname = `/${slug.join("/")}`;
  const domainKey = slug[0];
  const matchedDomain =
    HRM_DOMAINS.find((d) => d.key === domainKey) ?? HRM_DOMAINS[0];

  const sampleRecords = [
    { ref: "PKZ-2026-841", dept: "Sewing & Production", status: "Approved", updated: "Today, 10:15 AM" },
    { ref: "PKZ-2026-842", dept: "Quality & IE", status: "Pending HOD", updated: "Today, 11:02 AM" },
    { ref: "PKZ-2026-843", dept: "Accounts & Payroll", status: "In Review", updated: "Yesterday" },
    { ref: "PKZ-2026-844", dept: "HR & Compliance", status: "Verified", updated: "12 Dec 2026" },
  ];

  return (
    <div className="space-y-4">
      <PageHeader
        title={formatRouteTitle(pathname)}
        subtitle={`HRM Domain: ${matchedDomain.label} · ${matchedDomain.count} routes in module`}
        actions={
          <>
            <Link href="/dashboard">
              <Button variant="glass" size="sm">
                HRIS Dashboard
              </Button>
            </Link>
            <Link href="/user-management/dashboard-maker">
              <Button variant="accent" size="sm">
                Dashboard Maker
              </Button>
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
                  MODULE WORKSPACE · {pathname}
                </div>
                <CardTitle className="mt-0.5 text-lg">
                  {matchedDomain.label} Operational Queue
                </CardTitle>
                <CardDescription>
                  Glassmorphic operational view wired into the unified `(Hrm)` shell
                </CardDescription>
              </div>
              <Badge variant="accent">{matchedDomain.count} Routes</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto rounded-xl border border-white/12 bg-white/[0.03]">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-white/55">
                    <th className="px-3.5 py-2.5 font-medium">Reference</th>
                    <th className="px-3.5 py-2.5 font-medium">Division</th>
                    <th className="px-3.5 py-2.5 font-medium">Workflow State</th>
                    <th className="px-3.5 py-2.5 font-medium text-right">Last Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.07]">
                  {sampleRecords.map((row) => (
                    <tr key={row.ref} className="hover:bg-white/[0.05]">
                      <td className="px-3.5 py-2.5 font-medium text-white tabular-nums">
                        {row.ref}
                      </td>
                      <td className="px-3.5 py-2.5 text-white/75">{row.dept}</td>
                      <td className="px-3.5 py-2.5">
                        <Badge variant="subtle">{row.status}</Badge>
                      </td>
                      <td className="px-3.5 py-2.5 text-right text-white/60">{row.updated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader>
            <div className="flex items-center gap-2">
              <FolderKanban className="h-4 w-4 text-[var(--accent)]" />
              <CardTitle className="text-base">{matchedDomain.label} Routes</CardTitle>
            </div>
            <CardDescription>Navigate sibling pages in this domain</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1.5 max-h-72 overflow-y-auto">
            {matchedDomain.routes.map((r) => {
              const href = r.replace(/\[[^\]]+\]/g, "1");
              return (
                <Link
                  key={r}
                  href={href}
                  className="glass-nested flex items-center justify-between rounded-xl px-3 py-2 text-xs text-white/85"
                >
                  <span className="truncate">{formatRouteTitle(r)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/50 shrink-0" />
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
