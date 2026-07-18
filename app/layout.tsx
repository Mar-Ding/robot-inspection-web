import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata():Promise<Metadata>{
 const requestHeaders=await headers();
 const host=requestHeaders.get("x-forwarded-host")??requestHeaders.get("host")??"campusguard.local";
 const protocol=requestHeaders.get("x-forwarded-proto")??(host.includes("localhost")?"http":"https");
 const origin=`${protocol}://${host}`;
 return {title:"CampusGuard｜校园安全哨兵管理平台",description:"武汉理工大学校园巡检机器人可视化管理平台",icons:{icon:"/wut-logo.png",shortcut:"/wut-logo.png"},openGraph:{title:"CampusGuard｜校园安全哨兵管理平台",description:"实时掌握校园巡检机器人、任务、轨迹与安全告警。",url:origin,siteName:"CampusGuard",locale:"zh_CN",type:"website",images:[{url:`${origin}/og.png`,width:1731,height:909,alt:"CampusGuard 校园安全哨兵管理平台"}]},twitter:{card:"summary_large_image",title:"CampusGuard｜校园安全哨兵管理平台",description:"实时掌握校园巡检机器人、任务、轨迹与安全告警。",images:[`${origin}/og.png`]}};
}

export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="zh-CN"><body>{children}</body></html>}
