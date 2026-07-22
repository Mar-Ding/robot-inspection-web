import { apiError,apiSuccess } from "../../../lib/api";
import { listHistory } from "../../../lib/data-service";
import { getApiUser } from "../../../lib/auth";
export async function GET(){if(!await getApiUser())return apiError("UNAUTHORIZED","请先登录",401);const records=await listHistory();return apiSuccess(records,200,{total:records.length})}
