import type { AppUser,AuditLog } from "../../types/user";
export const mockUsers:AppUser[]=[
 {id:"USR-001",name:"龚毅青",email:"yiqing@example.edu.cn",role:"admin",status:"active",lastLoginAt:"2026-07-18 14:31:22"},
 {id:"USR-002",name:"张安",email:"zhangan@example.edu.cn",role:"operator",status:"active",lastLoginAt:"2026-07-18 13:58:04"},
 {id:"USR-003",name:"李巡",email:"lixun@example.edu.cn",role:"operator",status:"active",lastLoginAt:"2026-07-18 09:16:47"},
 {id:"USR-004",name:"王老师",email:"wang@example.edu.cn",role:"viewer",status:"active",lastLoginAt:"2026-07-17 16:44:10"},
];
export const mockAuditLogs:AuditLog[]=[
 {id:"LOG-003",actorEmail:"yiqing@example.edu.cn",action:"调整用户角色",target:"USR-004 · 只读查看者",createdAt:"2026-07-18 14:20:18"},
 {id:"LOG-002",actorEmail:"zhangan@example.edu.cn",action:"完成告警处置",target:"ALT-106",createdAt:"2026-07-18 13:22:41"},
 {id:"LOG-001",actorEmail:"yiqing@example.edu.cn",action:"创建巡检任务",target:"TASK-0718-07",createdAt:"2026-07-18 12:02:09"},
];
