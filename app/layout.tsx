import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CampusGuard｜校园安全哨兵管理平台",
  description: "武汉理工大学校园巡检机器人可视化管理平台",
  icons: { icon: "/wut-logo.png", shortcut: "/wut-logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
