import type { AlertDetail } from "../../types/alert";
export const alertDetails:AlertDetail[]=[
 {id:"A-001",level:"P0",title:"图书馆三楼异常高温",location:"图书馆三楼",time:"2026-07-18 14:32",robot:"哨兵-01",status:"pending",description:"检测到局部环境温度异常升高，建议立即排查。"},
 {id:"A-002",level:"P1",title:"操场跑道设施破损",location:"操场南侧跑道",time:"2026-07-18 13:15",robot:"哨兵-02",status:"processing",description:"路面裂纹和设施边缘松动已被识别。"},
 {id:"A-003",level:"P3",title:"食堂门口人员聚集预警",location:"南湖食堂东门",time:"2026-07-18 12:08",robot:"哨兵-03",status:"resolved",description:"检测到短时人员密度上升，已通知值班人员。"},
];
