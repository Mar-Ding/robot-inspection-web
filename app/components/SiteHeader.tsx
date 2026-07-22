import Link from "next/link";
import Image from "next/image";
import { AppNav } from "./AppNav";
export function SiteHeader({userName="安保值班员",role="值班员"}:{userName?:string;role?:string}){return <header className="topbar"><Link className="brand" href="/" aria-label="返回仪表盘"><Image src="/wut-logo.png" width={42} height={42} alt="武汉理工大学校徽" priority unoptimized/><span><b>CampusGuard</b><small>校园安全哨兵</small></span></Link><AppNav/><div className="user-actions"><span className="role-pill">{role}</span><span className="profile"><span>{userName.slice(0,1)}</span><b>{userName}</b></span></div></header>}
