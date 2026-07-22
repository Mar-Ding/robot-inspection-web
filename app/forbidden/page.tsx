import Link from "next/link";
export const metadata={title:"权限不足｜CampusGuard"};
export default function ForbiddenPage(){return <main className="center-page"><section className="panel access-card"><span>403</span><h1>你没有访问此页面的权限</h1><p>当前账号可以继续查看仪表盘和巡检历史。如需管理用户，请联系系统管理员调整角色。</p><Link className="primary-link" href="/">返回仪表盘</Link></section></main>}
