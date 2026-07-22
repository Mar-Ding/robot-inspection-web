export type UserRole="admin"|"operator"|"viewer";
export type UserStatus="active"|"disabled";
export interface AppUser { id:string; name:string; email:string; role:UserRole; status:UserStatus; lastLoginAt:string; }
export interface AuditLog { id:string; actorEmail:string; action:string; target:string; createdAt:string; }
