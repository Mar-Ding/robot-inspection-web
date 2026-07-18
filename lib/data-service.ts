import { desc,eq } from "drizzle-orm";
import { getDb } from "../db";
import { alerts,auditLogs,inspectionRecords,robots,users } from "../db/schema";
import { dashboardData } from "../data/mock/dashboard";
import { inspectionHistory } from "../data/mock/history";
import { mockAuditLogs,mockUsers } from "../data/mock/users";
import type { DashboardData } from "../types/dashboard";
import type { InspectionRecord } from "../types/history";
import type { AppUser,AuditLog,UserRole,UserStatus } from "../types/user";

const parsePoints=(value:string)=>{try{return JSON.parse(value) as string[]}catch{return []}};
export async function listHistory():Promise<InspectionRecord[]>{try{const db=getDb();const rows=await db.select().from(inspectionRecords).orderBy(desc(inspectionRecords.startedAt));if(!rows.length)return inspectionHistory;return rows.map(row=>({...row,taskId:undefined,routePoints:parsePoints(row.routePointsJson),alerts:[]})) as InspectionRecord[]}catch{return inspectionHistory}}
export async function getHistory(id:string){const records=await listHistory();return records.find(item=>item.id===id)??null}
export async function getDashboard():Promise<DashboardData>{try{const db=getDb();const [robotRows,alertRows]=await Promise.all([db.select().from(robots),db.select().from(alerts).orderBy(desc(alerts.occurredAt))]);if(!robotRows.length)return dashboardData;return {...dashboardData,onlineRobots:robotRows.filter(r=>r.status!=="offline"&&r.status!=="fault").length,totalRobots:robotRows.length,todayAlerts:alertRows.length,pendingAlerts:alertRows.filter(a=>a.status!=="resolved").length}}catch{return dashboardData}}
export async function listUsers():Promise<AppUser[]>{try{const rows=await getDb().select().from(users).orderBy(users.name);if(!rows.length)return mockUsers;return rows.map(row=>({id:row.id,name:row.name,email:row.email,role:row.role as UserRole,status:row.status as UserStatus,lastLoginAt:row.lastLoginAt??"从未登录"}))}catch{return mockUsers}}
export async function listAuditLogs():Promise<AuditLog[]>{try{const rows=await getDb().select().from(auditLogs).orderBy(desc(auditLogs.createdAt));return rows.length?rows:mockAuditLogs}catch{return mockAuditLogs}}
export async function updateUser(id:string,patch:{role?:UserRole;status?:UserStatus},actorEmail:string){const db=getDb();await db.update(users).set({...patch,updatedAt:new Date().toISOString()}).where(eq(users.id,id));await db.insert(auditLogs).values({id:crypto.randomUUID(),actorEmail,action:patch.role?"调整用户角色":"调整用户状态",target:id});return (await db.select().from(users).where(eq(users.id,id)))[0]??null}
