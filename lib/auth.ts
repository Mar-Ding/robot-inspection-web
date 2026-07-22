import { redirect } from "next/navigation";
import { getChatGPTUser,requireChatGPTUser } from "../app/chatgpt-auth";
import type { AppUser,UserRole } from "../types/user";

const labels:Record<UserRole,string>={admin:"管理员",operator:"安保值班员",viewer:"只读查看者"};
export const roleLabel=(role:UserRole)=>labels[role];

function roleFor(email:string):UserRole{
 const admins=(process.env.CAMPUSGUARD_ADMIN_EMAILS??"").split(",").map(v=>v.trim().toLowerCase()).filter(Boolean);
 const operators=(process.env.CAMPUSGUARD_OPERATOR_EMAILS??"").split(",").map(v=>v.trim().toLowerCase()).filter(Boolean);
 if(admins.includes(email.toLowerCase()))return "admin";
 if(operators.includes(email.toLowerCase()))return "operator";
 return "viewer";
}

export async function getAppUser():Promise<AppUser|null>{
 const chatGPTUser=await getChatGPTUser();
 if(chatGPTUser)return {id:chatGPTUser.email,name:chatGPTUser.displayName,email:chatGPTUser.email,role:roleFor(chatGPTUser.email),status:"active",lastLoginAt:new Date().toISOString()};
 if(process.env.CAMPUSGUARD_PUBLIC_DEMO === "true")return {id:"demo-viewer",name:"公开演示用户",email:"demo@campusguard.local",role:"viewer",status:"active",lastLoginAt:new Date().toISOString()};
 if(process.env.NODE_ENV!=="production")return {id:"demo-admin",name:"演示管理员",email:"admin@campusguard.local",role:"admin",status:"active",lastLoginAt:new Date().toISOString()};
 return null;
}

export async function requireAppUser(returnTo:string):Promise<AppUser>{
 const local=await getAppUser();
 if(local)return local;
 const user=await requireChatGPTUser(returnTo);
 return {id:user.email,name:user.displayName,email:user.email,role:roleFor(user.email),status:"active",lastLoginAt:new Date().toISOString()};
}

export async function requireRole(returnTo:string,allowed:UserRole[]):Promise<AppUser>{
 const user=await requireAppUser(returnTo);
 if(!allowed.includes(user.role))redirect("/forbidden");
 return user;
}

export async function getApiUser(allowed?:UserRole[]):Promise<AppUser|null>{
 const user=await getAppUser();
 if(!user||user.status!=="active")return null;
 if(allowed&&!allowed.includes(user.role))return null;
 return user;
}
