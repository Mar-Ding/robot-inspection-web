import { NextResponse } from "next/server";
export type ApiError={code:string;message:string};
export function apiSuccess<T>(data:T,status=200,meta?:Record<string,unknown>){return NextResponse.json({ok:true,data,meta:meta??null,error:null},{status})}
export function apiError(code:string,message:string,status=400){return NextResponse.json({ok:false,data:null,meta:null,error:{code,message} satisfies ApiError},{status})}
