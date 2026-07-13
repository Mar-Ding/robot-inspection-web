"use client";

import { useState } from "react";

const navItems = ["态势总览", "实时监控", "告警中心", "巡检历史", "任务调度"];

const robots = [
  { id: "CG-01", name: "哨兵 01", place: "图书馆北侧", battery: 86, status: "巡检中" },
  { id: "CG-02", name: "哨兵 02", place: "体育场东门", battery: 64, status: "驻守中" },
  { id: "CG-03", name: "哨兵 03", place: "实验楼 B 区", battery: 92, status: "巡检中" },
];

const alerts = [
  { level: "P1", title: "设备温度异常", place: "实验楼 B3 · 配电间", time: "14:32", tone: "orange" },
  { level: "P2", title: "消防通道占用", place: "图书馆 2F · 西侧", time: "13:46", tone: "amber" },
  { level: "P3", title: "人员短时聚集", place: "体育场 · 东入口", time: "12:08", tone: "blue" },
];

export default function Home() {
  const [active, setActive] = useState("态势总览");
  const [selectedRobot, setSelectedRobot] = useState(0);
  const [resolved, setResolved] = useState(false);

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setActive("态势总览")} aria-label="返回态势总览">
          <span className="brand-mark"><i /><i /><i /></span>
          <span><b>CampusGuard</b><small>校园安全哨兵</small></span>
        </button>

        <nav className="nav" aria-label="主导航">
          {navItems.map((item) => (
            <button key={item} className={active === item ? "active" : ""} onClick={() => setActive(item)}>
              {item}
            </button>
          ))}
        </nav>

        <div className="top-actions">
          <button className="icon-button" aria-label="查看通知"><span className="notification-dot" />⌁</button>
          <div className="operator"><span className="avatar">林</span><span><b>林泽宇</b><small>安保中心</small></span></div>
        </div>
      </header>

      <section className="dashboard">
        <div className="page-heading">
          <div>
            <span className="eyebrow"><i /> CAMPUS LIVE COMMAND</span>
            <h1>{active}</h1>
            <p>全域机器人集群运行平稳，实时掌握校园安全态势。</p>
          </div>
          <div className="heading-actions">
            <div className="live-time"><span>系统时间</span><b>14:38:26</b><small>2026.07.13 · MON</small></div>
            <button className="primary-button">＋ 下发巡检任务</button>
          </div>
        </div>

        <section className="metrics" aria-label="关键指标">
          <article className="metric hero-metric">
            <div className="metric-top"><span>在线机器人</span><i className="pulse" /></div>
            <div className="metric-value"><b>08</b><em>/ 09</em></div>
            <div className="spark-bars">{[42,58,48,72,65,82,76,92,78,88,94,86].map((n,i)=><i key={i} style={{height:`${n}%`}} />)}</div>
            <small><strong>↑ 12.5%</strong> 较昨日同期</small>
          </article>
          <article className="metric">
            <div className="metric-top"><span>今日巡检里程</span><i className="metric-symbol">↗</i></div>
            <div className="metric-value"><b>42.8</b><em> km</em></div>
            <div className="mini-line"><i /><i /><i /><i /><i /><i /></div>
            <small><strong>目标 50 km</strong><span>完成 85.6%</span></small>
          </article>
          <article className="metric alert-metric">
            <div className="metric-top"><span>待处理告警</span><i className="metric-symbol">!</i></div>
            <div className="metric-value"><b>{resolved ? "02" : "03"}</b><em> 条</em></div>
            <div className="severity"><span><i className="red" />紧急 0</span><span><i className="orange" />严重 {resolved ? 0 : 1}</span><span><i className="amber" />一般 2</span></div>
          </article>
          <article className="metric score-metric">
            <div className="metric-top"><span>校园安全指数</span><i className="metric-symbol">◎</i></div>
            <div className="score-wrap"><div className="score-ring"><b>96</b><small>SAFE</small></div><div><strong>运行优良</strong><p>近 7 日持续稳定</p></div></div>
            <small><strong>领先 92% 同类校园</strong></small>
          </article>
        </section>

        <section className="workspace-grid">
          <article className="panel map-panel">
            <div className="panel-heading"><div><span className="kicker">LIVE MAP</span><h2>校园巡检态势</h2></div><div className="panel-tabs"><button className="active">机器人</button><button>告警</button><button>热力</button></div></div>
            <div className="map-canvas">
              <div className="grid-lines" />
              <div className="road road-a" /><div className="road road-b" /><div className="road road-c" />
              <div className="building library"><span>图书馆</span></div>
              <div className="building lab"><span>实验楼</span></div>
              <div className="building center"><span>行政中心</span></div>
              <div className="field"><i /><span>体育场</span></div>
              {robots.map((robot, index)=><button key={robot.id} aria-label={`选择${robot.name}`} onClick={()=>setSelectedRobot(index)} className={`robot-pin pin-${index+1} ${selectedRobot===index?"selected":""}`}><span>⌁</span><small>{robot.id}</small></button>)}
              <div className="route"><i /><i /><i /><i /><i /></div>
              <div className="map-controls"><button aria-label="放大">＋</button><button aria-label="缩小">−</button></div>
              <div className="map-legend"><span><i className="green" />在线</span><span><i className="orange" />告警</span><span><i className="gray" />离线</span></div>
              <div className="robot-float"><span className="float-icon">⌁</span><div><small>{robots[selectedRobot].id} · {robots[selectedRobot].status}</small><b>{robots[selectedRobot].name}</b><span>{robots[selectedRobot].place}</span></div><em>{robots[selectedRobot].battery}%</em></div>
            </div>
          </article>

          <aside className="right-stack">
            <article className="panel alert-panel">
              <div className="panel-heading"><div><span className="kicker orange-text">ATTENTION</span><h2>实时告警</h2></div><button className="text-button">查看全部 ↗</button></div>
              <div className="alert-list">
                {alerts.map((alert,index)=><button key={alert.time} className={`alert-item ${index===0&&resolved?"resolved":""}`} onClick={()=>index===0&&setResolved(!resolved)}><span className={`level ${alert.tone}`}>{index===0&&resolved?"OK":alert.level}</span><div><b>{index===0&&resolved?"告警已处理":alert.title}</b><small>{alert.place}</small></div><time>{alert.time}</time></button>)}
              </div>
              <div className="ai-note"><span>AI</span><p><b>智能研判</b> 实验楼设备温度较基线高 18%，建议优先复核。</p></div>
            </article>

            <article className="panel fleet-panel">
              <div className="panel-heading"><div><span className="kicker">FLEET STATUS</span><h2>机器人集群</h2></div><span className="online-pill">● 8 在线</span></div>
              {robots.map((robot,index)=><button key={robot.id} className={`fleet-row ${selectedRobot===index?"selected":""}`} onClick={()=>setSelectedRobot(index)}><span className="bot-icon">⌁</span><div><b>{robot.name}</b><small>{robot.place}</small></div><span className="battery"><i style={{width:`${robot.battery}%`}} /><small>{robot.battery}%</small></span></button>)}
            </article>
          </aside>
        </section>
      </section>

      <footer><span><i className="green" /> 系统运行正常</span><span>数据延迟 28ms</span><span>最后同步 14:38:25</span><b>SECURE CONNECTION · AES-256</b></footer>
    </main>
  );
}
