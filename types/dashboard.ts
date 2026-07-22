export interface DashboardAlert { level:string; title:string; place:string; time:string; tone:"critical"|"high"|"low"; }
export interface DashboardRobot { id:string; place:string; state:string; battery:number; tone:"blue"|"green"|"orange"|"gray"; }
export interface DashboardData { onlineRobots:number; totalRobots:number; todayDistanceKm:number; completedRoutes:number; todayAlerts:number; pendingAlerts:number; alerts:DashboardAlert[]; robots:DashboardRobot[]; }
