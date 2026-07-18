import type { RobotDetail } from "../../types/robot";
export const robotDetails:RobotDetail[]=[
 {id:"R-001",name:"哨兵-01",model:"CampusGuard X1",status:"online",battery:72,location:"操场南侧",lastOnline:"2 分钟前",task:"常规巡检",sensors:["摄像头","热成像","气体检测"],maintenance:["本周已维护","电池健康良好"],fault:"无"},
 {id:"R-002",name:"哨兵-02",model:"CampusGuard X1",status:"charging",battery:38,location:"充电桩 A",lastOnline:"6 分钟前",task:"待机",sensors:["摄像头","激光雷达"],maintenance:["上月更换传感器"],fault:"无"},
 {id:"R-003",name:"哨兵-03",model:"CampusGuard X2",status:"fault",battery:21,location:"图书馆东侧",lastOnline:"18 分钟前",task:"故障检修",sensors:["摄像头"],maintenance:["等待维修"],fault:"转向模块异常"},
 {id:"R-004",name:"哨兵-04",model:"CampusGuard X2",status:"offline",battery:12,location:"宿舍区",lastOnline:"1 小时前",task:"离线",sensors:["热成像","摄像头"],maintenance:["网络信号弱"],fault:"通信中断"},
];
