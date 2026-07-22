import { SiteHeader } from "../components/SiteHeader";
import { MonitorClient } from "../components/monitor/MonitorClient";
import { robotDetails } from "../../data/mock/robots";
import { requireAppUser,roleLabel } from "../../lib/auth";
export const dynamic="force-dynamic";export const metadata={title:"实时监控｜CampusGuard"};
export default async function MonitorPage(){const user=await requireAppUser("/monitor");return <main className="shell"><SiteHeader userName={user.name} role={roleLabel(user.role)}/><div className="content"><section className="page-head"><div><p className="eyebrow">实时态势</p><h1>实时监控</h1><p>查看机器人位置、巡检轨迹、连接状态与设备信息</p></div></section><MonitorClient robots={robotDetails}/></div></main>}
