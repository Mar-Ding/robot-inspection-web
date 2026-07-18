import { apiError,apiSuccess } from "../../../../lib/api";
import { getHistory } from "../../../../lib/data-service";
import { getApiUser } from "../../../../lib/auth";
export async function GET(_:Request,{params}:{params:Promise<{id:string}>}){if(!await getApiUser())return apiError("UNAUTHORIZED","请先登录",401);const {id}=await params;const record=await getHistory(id);return record?apiSuccess(record):apiError("NOT_FOUND","未找到巡检记录",404)}
