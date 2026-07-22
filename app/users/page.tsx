import { SiteHeader } from "../components/SiteHeader";
import { UsersClient } from "../components/users/UsersClient";
import { requireRole,roleLabel } from "../../lib/auth";
import { listAuditLogs,listUsers } from "../../lib/data-service";
export const dynamic="force-dynamic";
export const metadata={title:"用户权限｜CampusGuard"};
export default async function UsersPage(){const [user,users,auditLogs]=await Promise.all([requireRole("/users",["admin"]),listUsers(),listAuditLogs()]);return <main className="shell"><SiteHeader userName={user.name} role={roleLabel(user.role)}/><div className="content"><section className="page-head"><div><p className="eyebrow">访问控制</p><h1>用户与权限</h1><p>管理平台账号、角色边界和重要操作记录</p></div></section><UsersClient initialUsers={users} auditLogs={auditLogs}/></div></main>}
