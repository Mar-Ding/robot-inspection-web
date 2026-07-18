import { apiError,apiSuccess } from "../../../lib/api";
import { getDashboard } from "../../../lib/data-service";
import { getApiUser } from "../../../lib/auth";
export async function GET(){if(!await getApiUser())return apiError("UNAUTHORIZED","请先登录",401);return apiSuccess(await getDashboard(),200,{generatedAt:new Date().toISOString()})}
