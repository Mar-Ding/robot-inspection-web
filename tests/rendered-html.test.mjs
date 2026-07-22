import assert from "node:assert/strict";
import { access,readFile } from "node:fs/promises";
import test from "node:test";

const root=new URL("../",import.meta.url);
const read=(path)=>readFile(new URL(path,root),"utf8");

test("build emits a Cloudflare-compatible server bundle",async()=>{await access(new URL("dist/server/index.js",root));await access(new URL("dist/client/og.png",root));const hosting=JSON.parse(await read(".openai/hosting.json"));assert.equal(hosting.d1,"DB")});

test("dashboard uses aggregated data and a live timestamp",async()=>{const [page,client]=await Promise.all([read("app/page.tsx"),read("app/components/dashboard/DashboardClient.tsx")]);assert.match(page,/getDashboard/);assert.match(client,/setInterval/);assert.match(client,/在线机器人/);assert.match(client,/href="\/history"/);assert.doesNotMatch(client,/2026-07-17 14:38:26/)});

test("inspection history includes filters, empty state and details",async()=>{const client=await read("app/components/history/HistoryClient.tsx");assert.match(client,/type="date"/);assert.match(client,/全部机器人/);assert.match(client,/没有符合条件的巡检记录/);assert.match(client,/路线轨迹/);assert.match(client,/执行摘要/)});

test("authorization is enforced on pages and APIs",async()=>{const [usersPage,userApi,auth]=await Promise.all([read("app/users/page.tsx"),read("app/api/users/[id]/route.ts"),read("lib/auth.ts")]);assert.match(usersPage,/requireRole\("\/users",\["admin"\]\)/);assert.match(userApi,/getApiUser\(\["admin"\]\)/);assert.match(userApi,/INVALID_ROLE/);assert.match(auth,/return null/)});

test("database schema covers required business entities",async()=>{const schema=await read("db/schema.ts");for(const table of ["users","robots","inspectionRoutes","inspectionTasks","inspectionRecords","alerts","alertActions","auditLogs"])assert.match(schema,new RegExp(`export const ${table}=`))});
