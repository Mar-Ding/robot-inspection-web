"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [{href:"/",label:"仪表盘"},{href:"/monitor",label:"实时监控"},{href:"/robots",label:"机器人"},{href:"/alerts",label:"告警中心"},{href:"/history",label:"巡检历史"},{href:"/users",label:"用户权限"}];
export function AppNav(){const pathname=usePathname();return <nav className="nav" aria-label="主导航">{links.map(item=><Link key={item.href} href={item.href} className={pathname===item.href?"active":""}>{item.label}</Link>)}</nav>}
