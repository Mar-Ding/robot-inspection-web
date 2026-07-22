export type RobotStatus="online"|"charging"|"fault"|"offline";
export interface RobotDetail{id:string;name:string;model:string;status:RobotStatus;battery:number;location:string;lastOnline:string;task:string;sensors:string[];maintenance:string[];fault:string}
