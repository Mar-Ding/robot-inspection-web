"use client";

import { useMemo, useState } from "react";

const nav = ["仪表盘", "实时监控", "告警中心", "巡检历史", "任务管理", "系统设置"];

const alerts = [
  { level: "P0", title: "图书馆三层检测到异常高温", place: "图书馆 · 三层东区", time: "14:32:08", tone: "critical" },
  { level: "P1", title: "操场跑道发现设施破损", place: "主操场 · 南侧跑道", time: "13:15:24", tone: "high" },
  { level: "P3", title: "食堂门口人员聚集预警", place: "南湖食堂 · 东门", time: "12:08:41", tone: "low" },
];

const robots = [
  { id: "哨兵-01", place: "操场南侧", state: "巡检中", battery: 72, tone: "blue" },
  { id: "哨兵-02", place: "图书馆", state: "在线", battery: 86, tone: "green" },
  { id: "哨兵-03", place: "充电中心", state: "充电中", battery: 41, tone: "orange" },
  { id: "哨兵-04", place: "东校门", state: "离线", battery: 0, tone: "gray" },
];

export default function Home() {
  const [active, setActive] = useState("仪表盘");
  const [notice, setNotice] = useState(2);
  const now = useMemo(() => "2026-07-17 14:38:26", []);

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="返回仪表盘">
          <img src="/wut-logo.png" alt="武汉理工大学校徽" />
          <span><b>CampusGuard</b><small>校园安全哨兵</small></span>
        </a>
        <nav className="nav" aria-label="主导航">
          {nav.map((item) => (
            <button key={item} className={active === item ? "active" : ""} onClick={() => setActive(item)}>{item}</button>
          ))}
        </nav>
        <div className="user-actions">
          <button className="bell" aria-label={`${notice} 条未处理告警`} onClick={() => setNotice(0)}>
            <span className="bell-shape" />{notice > 0 && <i>{notice}</i>}
          </button>
          <button className="profile"><span>安</span><b>安保值班员</b></button>
        </div>
      </header>

      <div className="content" id="top">
        <section className="page-head">
          <div><p className="eyebrow">安全态势中心</p><h1>{active}</h1><p>实时掌握校园巡检机器人与安全告警状态</p></div>
          <div className="head-actions"><span className="live"><i />数据实时同步</span><time>{now}</time><button className="secondary">刷新数据</button></div>
        </section>

        <section className="metrics" aria-label="核心指标">
          <Metric label="在线机器人" value="3 / 4" note="1 台正在充电" trend="运行正常" tone="blue" />
          <Metric label="今日巡检" value="12.5 km" note="已完成 7 条路线" trend="较昨日 +12%" tone="green" />
          <Metric label="今日告警" value="8 次" note="含 1 条紧急告警" trend="较昨日 -30%" tone="orange" />
          <Metric label="待处理" value="2 条" note="最早等待 6 分钟" trend="需要关注" tone="red" />
        </section>

        <section className="grid charts-row">
          <article className="panel trend-panel">
            <PanelHead title="近 24 小时告警趋势" meta="按告警级别统计" />
            <div className="chart" aria-label="告警趋势示意图">
              <div className="y-labels"><span>12</span><span>8</span><span>4</span><span>0</span></div>
              <div className="plot"><div className="line line-a" /><div className="line line-b" /><div className="peak"><span>8</span></div><div className="x-labels"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>现在</span></div></div>
            </div>
            <div className="legend"><span><i className="dot orange" />全部告警</span><span><i className="dot blue" />已处理</span></div>
          </article>

          <article className="panel risk-panel">
            <PanelHead title="隐患类型分布" meta="今日累计 8 次" />
            <div className="risk-content">
              <div className="donut"><span><b>8</b><small>告警总数</small></span></div>
              <div className="risk-list">
                <Risk label="异常高温" value="3" width="75%" tone="red" />
                <Risk label="设施破损" value="2" width="50%" tone="orange" />
                <Risk label="人员聚集" value="2" width="50%" tone="blue" />
                <Risk label="其他隐患" value="1" width="25%" tone="gray" />
              </div>
            </div>
          </article>
        </section>

        <section className="grid lower-row">
          <article className="panel alerts-panel">
            <PanelHead title="最近告警" meta="实时更新" action="查看全部" />
            <div className="alert-list">
              {alerts.map((alert) => <div className={`alert ${alert.tone}`} key={alert.title}><b>{alert.level}</b><div><strong>{alert.title}</strong><span>{alert.place}</span></div><time>{alert.time}</time><button>查看</button></div>)}
            </div>
          </article>
          <article className="panel robots-panel">
            <PanelHead title="机器人实时状态" meta="最后更新 2 秒前" />
            <div className="robot-list">
              {robots.map((robot) => <div className="robot" key={robot.id}><span className={`robot-mark ${robot.tone}`}>R</span><div><strong>{robot.id}</strong><small>{robot.place}</small></div><div className="battery"><span><i style={{ width: `${robot.battery}%` }} /></span><small>{robot.battery ? `${robot.battery}%` : "—"}</small></div><em className={robot.tone}>{robot.state}</em></div>)}
            </div>
          </article>
        </section>

        <section className="panel map-panel">
          <PanelHead title="今日巡检轨迹概览" meta="4 台机器人 · 7 条路线" action="进入实时监控" />
          <div className="campus-map">
            <div className="map-grid" /><div className="building library">图书馆</div><div className="building canteen">南湖食堂</div><div className="building lab">实验楼</div><div className="field">主操场</div>
            <div className="route route-one" /><div className="route route-two" />
            <MapPin name="哨兵-01" className="pin-one" /><MapPin name="哨兵-02" className="pin-two" /><span className="alert-pin">!</span>
            <div className="map-legend"><span><i className="dot blue" />巡检轨迹</span><span><i className="dot green" />在线机器人</span><span><i className="dot red" />隐患点</span></div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Metric({ label, value, note, trend, tone }: { label: string; value: string; note: string; trend: string; tone: string }) {
  return <article className={`metric ${tone}`}><div className="metric-top"><span>{label}</span><i /></div><strong>{value}</strong><div><small>{note}</small><em>{trend}</em></div></article>;
}

function PanelHead({ title, meta, action }: { title: string; meta: string; action?: string }) {
  return <header className="panel-head"><div><h2>{title}</h2><span>{meta}</span></div>{action && <button>{action} <b>→</b></button>}</header>;
}

function Risk({ label, value, width, tone }: { label: string; value: string; width: string; tone: string }) {
  return <div className="risk"><div><span>{label}</span><b>{value}</b></div><i><em className={tone} style={{ width }} /></i></div>;
}

function MapPin({ name, className }: { name: string; className: string }) {
  return <span className={`map-pin ${className}`}><i>R</i><b>{name}</b></span>;
}
