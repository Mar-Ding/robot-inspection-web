export type AlertLevel="P0"|"P1"|"P2"|"P3";
export type AlertStatus="pending"|"processing"|"resolved";
export interface AlertDetail{id:string;level:AlertLevel;title:string;location:string;time:string;robot:string;status:AlertStatus;description:string}
