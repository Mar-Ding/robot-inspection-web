import { apiError,apiSuccess } from "../../../lib/api";
import { listAuditLogs,listUsers } from "../../../lib/data-service";
import { getApiUser } from "../../../lib/auth";
export async function GET(){if(!await getApiUser(["admin"]))return apiError("FORBIDDEN","需要管理员权限",403);const [users,auditLogs]=await Promise.all([listUsers(),listAuditLogs()]);return apiSuccess({users,auditLogs})}
