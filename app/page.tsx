import { SiteHeader } from "./components/SiteHeader";
import { DashboardClient } from "./components/dashboard/DashboardClient";
import { requireAppUser,roleLabel } from "../lib/auth";
import { getDashboard } from "../lib/data-service";
export const dynamic="force-dynamic";
export default async function Home(){const [user,data]=await Promise.all([requireAppUser("/"),getDashboard()]);return <main className="shell"><SiteHeader userName={user.name} role={roleLabel(user.role)}/><DashboardClient data={data}/></main>}
