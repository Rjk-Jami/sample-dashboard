import { DashboardShell } from "@/components/shared/Sidebar/DashboardShell";
import { HrmOrgDashboard } from "@/components/modules/Hrm/Dashboard/HrmOrgDashboard";

export default function HomePage() {
  return (
    <DashboardShell>
      <HrmOrgDashboard />
    </DashboardShell>
  );
}
