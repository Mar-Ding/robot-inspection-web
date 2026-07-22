import { dashboardData } from "../../../data/mock/dashboard";

const tasks = [
  { name: "图书馆三层巡检", zone: "图书馆 · 三层东区", progress: 82, status: "进行中", eta: "12 分钟" },
  { name: "南湖食堂入口巡查", zone: "南湖食堂 · 东门", progress: 64, status: "待执行", eta: "18 分钟" },
  { name: "实验楼设备检查", zone: "实验楼 · 2号楼", progress: 100, status: "已完成", eta: "已结束" },
  { name: "主操场跑道巡逻", zone: "主操场 · 南侧", progress: 48, status: "进行中", eta: "22 分钟" },
];

export function InspectionOverviewClient() {
  const { onlineRobots, totalRobots, todayDistanceKm, completedRoutes, todayAlerts, pendingAlerts } = dashboardData;

  return (
    <main className="embed-shell">
      <section className="embed-header">
        <div>
          <p className="eyebrow">巡检任务总览</p>
          <h1>今日巡检任务与机器人状态</h1>
          <p>适合嵌入到现有业务系统或内部看板中展示。</p>
        </div>
        <div className="embed-pill">
          <span className="dot green" />实时同步
        </div>
      </section>

      <section className="embed-metrics" aria-label="巡检关键指标">
        <article className="embed-card">
          <span>任务完成率</span>
          <strong>76%</strong>
          <small>已完成 {completedRoutes} / 9 项</small>
        </article>
        <article className="embed-card">
          <span>在线机器人</span>
          <strong>{onlineRobots}/{totalRobots}</strong>
          <small>今日里程 {todayDistanceKm.toFixed(1)} km</small>
        </article>
        <article className="embed-card">
          <span>今日告警</span>
          <strong>{todayAlerts}</strong>
          <small>待处理 {pendingAlerts} 条</small>
        </article>
      </section>

      <section className="embed-grid">
        <article className="embed-panel">
          <div className="panel-head">
            <div>
              <h2>巡检任务进度</h2>
              <span>按路线与区域分组</span>
            </div>
          </div>
          <div className="task-list">
            {tasks.map((task) => (
              <div className="task-card" key={task.name}>
                <div className="task-top">
                  <div>
                    <strong>{task.name}</strong>
                    <small>{task.zone}</small>
                  </div>
                  <span className={`task-chip ${task.status === "已完成" ? "done" : task.status === "进行中" ? "active" : "pending"}`}>
                    {task.status}
                  </span>
                </div>
                <div className="progress-row">
                  <div className="progress-bar">
                    <i style={{ width: `${task.progress}%` }} />
                  </div>
                  <b>{task.progress}%</b>
                </div>
                <div className="task-foot">
                  <span>预计 {task.eta}</span>
                  <span>{task.progress >= 100 ? "已归档" : "持续监控中"}</span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="embed-panel">
          <div className="panel-head">
            <div>
              <h2>机器人实时状态</h2>
              <span>覆盖重点区域与低电量设备</span>
            </div>
          </div>
          <div className="robot-list compact-list">
            {dashboardData.robots.map((robot) => (
              <div className="robot-row" key={robot.id}>
                <div className="robot-badge">R</div>
                <div>
                  <strong>{robot.id}</strong>
                  <small>{robot.place}</small>
                </div>
                <span className={`robot-state ${robot.tone}`}>{robot.state}</span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
