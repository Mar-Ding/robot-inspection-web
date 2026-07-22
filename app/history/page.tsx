import { SiteHeader } from "../components/SiteHeader";
import { HistoryClient } from "../components/history/HistoryClient";
import { requireAppUser,roleLabel } from "../../lib/auth";
import { listHistory } from "../../lib/data-service";
export const dynamic="force-dynamic";
export const metadata={title:"巡检历史｜CampusGuard"};
export default async function HistoryPage(){const [user,records]=await Promise.all([requireAppUser("/history"),listHistory()]);return <main className="shell"><SiteHeader userName={user.name} role={roleLabel(user.role)}/><div className="content"><section className="page-head"><div><p className="eyebrow">巡检档案</p><h1>巡检历史</h1><p>查询历史任务，回顾巡检轨迹、执行结果与沿途告警</p></div><div className="head-actions"><span className="live"><i/>记录已同步</span></div></section><HistoryClient records={records}/></div></main>}
