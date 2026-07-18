# 校园巡检机器人可视化管理平台 — UI 框架规划

## 一、项目定位

**产品名称**：CampusGuard 校园安全哨兵管理平台

**一句话描述**：为安保人员提供哨兵机器人实时监控、隐患告警、巡检调度、历史回溯的统一 Web 管理后台。

**用户角色**：校园安保人员（主）、系统管理员（辅）

---

## 二、技术栈（沿用健康监测系统）

| 层 | 技术 | 说明 |
|---|---|---|
| 前端框架 | React 18 + Vite 5 | SPA 单页应用 |
| UI 组件库 | Ant Design 5 | 表格/表单/弹窗/菜单等 |
| 图表可视化 | Recharts 3 | 巡检趋势图、告警统计图 |
| 动画 | Framer Motion | 页面过渡、告警动效 |
| 路由 | React Router v6 | SPA 路由管理 |
| HTTP 客户端 | Axios | API 请求 |
| 地图 | Leaflet / 天地图 API | GIS 校园地图 |
| 后端框架 | Flask + Flask-CORS | RESTful API |
| 实时通信 | WebSocket (Flask-SocketIO) | 告警推送、机器人状态推送 |
| 数据库 | MySQL/MariaDB + JSON 文件 | 结构化 + 轻量存储 |
| AI 集成 | DeepSeek API + VLM | 隐患语义分析、AI 科普问答 |

---

## 三、设计系统 (Design Tokens)

### 3.1 品牌色板（校园安防主题：蓝 + 橙）

```css
:root {
  /* === 背景层级 === */
  --app-bg:              #f3f6fa;       /* 页面底色（冷灰蓝） */
  --surface:             #ffffff;       /* 卡片/面板背景 */
  --surface-soft:        #f7fafd;       /* 次级背景 */
  --surface-muted:       #eef3f8;       /* 弱化背景 */

  /* === 边框 === */
  --border-soft:         #dce3ea;       /* 柔和边框 */
  --border-strong:       #c4cdd6;       /* 强调边框 */

  /* === 品牌色 === */
  --brand-primary:       #1a5feb;       /* 主色：深蓝（可靠/专业） */
  --brand-secondary:     #f57c00;       /* 辅色：橙色（警示/行动） */
  --brand-info:          #3b82f6;       /* 信息蓝 */
  --brand-success:       #10b981;       /* 正常/在线 */
  --brand-warning:       #f59e0b;       /* 注意/待处理 */
  --brand-danger:        #ef4444;       /* 危险/严重告警 */
  
  /* === 文字 === */
  --text-main:           #1e293b;       /* 主文字 */
  --text-subtle:         #64748b;       /* 次要文字 */
  --text-faint:          #94a3b8;       /* 提示文字 */

  /* === 圆角 === */
  --radius-xl:           28px;
  --radius-lg:           22px;
  --radius-md:           18px;
  --radius-sm:           14px;
  --radius-xs:           10px;

  /* === 阴影 === */
  --shadow-soft:         0 18px 40px rgba(15, 23, 42, 0.06);
  --shadow-card:         0 4px 20px rgba(15, 23, 42, 0.04);
  --shadow-popover:      0 12px 32px rgba(15, 23, 42, 0.10);

  /* === 告警等级色 === */
  --alert-critical:      #ef4444;       /* P0 紧急：火灾/非法闯入 */
  --alert-high:          #f57c00;       /* P1 严重：设备异常/违规用电 */
  --alert-medium:        #f59e0b;       /* P2 一般：设施破损/通道堵塞 */
  --alert-low:           #3b82f6;       /* P3 提示：人员聚集预警 */
}
```

### 3.2 排版

| 层级 | 字号 | 字重 | 用途 |
|---|---|---|---|
| H1 | 28px | 700 | 页面标题 |
| H2 | 22px | 700 | 区域标题 |
| H3 | 16px | 600 | 卡片标题 |
| Body | 14px | 400 | 正文/表格 |
| Caption | 12px | 400 | 辅助信息/时间戳 |
| Badge | 11px | 700 | 标签/徽标 |

---

## 四、路由与页面结构

```
/login              →  LoginPage           登录页
/                   →  DashboardPage        仪表盘总览（首页）
/monitor            →  MonitorPage          实时监控（GIS 地图 + 机器人状态）
/alerts             →  AlertPage            告警中心（告警列表 + 分级处理）
/history            →  HistoryPage          巡检历史（记录查询 + 数据回放）
/tasks              →  TaskPage             任务管理（调度 + 下发指令）
/system             →  SystemPage           系统设置（机器人管理 + 配置）
```

### 4.1 页面导航结构

```
TopBar（顶部导航栏 - sticky）
├── Logo + 平台名称（"校园安全哨兵"）
├── 导航菜单（胶囊式 pill buttons）
│   ├── 📊 仪表盘     → /
│   ├── 🗺️ 实时监控    → /monitor
│   ├── 🔔 告警中心    → /alerts
│   ├── 📋 巡检历史    → /history
│   ├── 📝 任务管理    → /tasks
│   └── ⚙️ 系统设置    → /system
├── 通知铃铛（未处理告警数 badge）  
└── 用户头像下拉菜单（当前安保人员信息/退出）
```

---

## 五、页面详细设计

### 5.1 登录页 `/login`

```
┌────────────────────────────────────────────┐
│                                            │
│         🛡️ 校园安全哨兵管理平台              │
│                                            │
│     ┌──────────────────────┐               │
│     │  用户名               │               │
│     │  [_______________]   │               │
│     │  密码                 │               │
│     │  [_______________]   │               │
│     │                      │               │
│     │  [═══ 登 录 ═══]     │               │
│     └──────────────────────┘               │
│                                            │
└────────────────────────────────────────────┘
```

### 5.2 仪表盘总览 `/` (DashboardPage)

**页面布局：四行式网格**

```
┌─────────────────────────────────────────────────────────────┐
│ 📊 安全态势总览                        ⏰ 日期时间  🔄 刷新   │
├─────────────────────────────────────────────────────────────┤
│ Row 1: 统计卡片行（4 个指标卡）                               │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│ │ 在线机器人 │ │ 今日巡检  │ │ 今日告警  │ │ 待处理    │       │
│ │   3/4    │ │  12.5km  │ │   8 次   │ │   2 条    │       │
│ │ ● 正常   │ │ ↑ 12%    │ │ ↓ 30%    │ │ ⚠ 需关注  │       │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
├─────────────────────────────────────────────────────────────┤
│ Row 2: 双列布局                                             │
│ ┌──────────────────┐ ┌──────────────────┐                  │
│ │ 近24h告警趋势     │ │ 隐患类型分布      │                  │
│ │  (Recharts 折线图)│ │  (Recharts 饼图)  │                  │
│ └──────────────────┘ └──────────────────┘                  │
├─────────────────────────────────────────────────────────────┤
│ Row 3: 双列布局                                             │
│ ┌──────────────────┐ ┌──────────────────┐                  │
│ │ 最近告警列表      │ │ 机器人实时状态    │                  │
│ │ (Ant Table 简洁版)│ │ (卡片列表+电量条)  │                  │
│ └──────────────────┘ └──────────────────┘                  │
├─────────────────────────────────────────────────────────────┤
│ Row 4: 单列全宽                                             │
│ ┌──────────────────────────────────────┐                    │
│ │ 今日巡检轨迹概览 (GIS 小地图，只读)     │                    │
│ └──────────────────────────────────────┘                    │
└─────────────────────────────────────────────────────────────┘
```

**组件清单**：
- `StatsCard` — 统计指标卡片（图标 + 数值 + 趋势箭头）
- `AlertTrendChart` — Recharts 折线图
- `RiskTypePieChart` — Recharts 饼图
- `RecentAlertTable` — Ant Table（简化版）
- `RobotStatusCards` — 机器人状态卡片列表
- `MiniMap` — Leaflet 小型 GIS 地图（只读）

### 5.3 实时监控页 `/monitor` (MonitorPage)

**左右分栏布局 — 左侧大图（GIS地图+实时画面），右侧信息面板**

```
┌──────────────────────────────────────────────────────────────────────────┐
│ 🗺️ 实时监控                                          🔴 LIVE  刷新: 2s   │
├────────────────────────────────┬─────────────────────────────────────────┤
│                                │  🤖 机器人选择器                         │
│                                │  ┌─────────┐ ┌─────────┐ ┌─────────┐   │
│                                │  │🟢哨兵-01 │ │🟢哨兵-02 │ │🟡哨兵-03 │   │
│     GIS 校园地图                │  │ 操场区域  │ │ 图书馆   │ │ 充电中   │   │
│     (Leaflet 全交互)            │  └─────────┘ └─────────┘ └─────────┘   │
│                                │  ┌─────────┐                            │
│  ● 哨兵-01 (实时位置)           │  │🔴哨兵-04 │                            │
│  ● 哨兵-02                     │  │ 离线     │                            │
│  ● 哨兵-03 (充电桩)            │  └─────────┘                            │
│  ○ 哨兵-04 (离线)              ├─────────────────────────────────────────┤
│                                │  📊 当前选中机器人详情                     │
│  ── 巡检轨迹线                  │  ┌─────────────────────────────────────┐│
│  📍 隐患标记点                  │  │ 哨兵-01          🟢 在线  电量 72%  ││
│                                │  │ ████████░░░░░░░░░░░░░               ││
│  ┌──────────────────────────┐  │  │                                     ││
│  │ 实时摄像头画面 (可切换)     │  │  │ 速度: 0.8 m/s    位置: 操场南侧     ││
│  │ [可见光] [红外热成像]      │  │  │ 任务: 常规巡检    已巡: 3.2 km      ││
│  │                          │  │  │ CPU: 45%         RAM: 62%          ││
│  │    (视频流画面)            │  │  │ 网络: 🟢 5G      温度: 42°C        ││
│  └──────────────────────────┘  │  │                                     ││
│                                │  │ 今日发现隐患: 2    最后上报: 2s前     ││
│                                │  └─────────────────────────────────────┘│
│                                ├─────────────────────────────────────────┤
│                                │  ⚠ 最近告警                             │
│                                │  🔴 14:32 图书馆三楼检测到异常高温       │
│                                │  🟠 13:15 操场跑道发现设施破损           │
│                                │  🔵 12:08 食堂门口人员聚集预警           │
│                                │  [查看全部告警 →]                       │
├────────────────────────────────┴─────────────────────────────────────────┤
│ 底部状态栏 🔔 在线:3 | 巡检中:2 | 充电中:1 | 离线:1   今日总里程: 12.5km   告警:8次  │
└──────────────────────────────────────────────────────────────────────────┘
```

**交互说明**：
- **左侧大图区域**：默认显示 GIS 校园地图，地图上实时标注各机器人位置、巡检轨迹、隐患标记点。地图内嵌一个可折叠的 PIP 摄像头小窗（画中画）
- **右侧信息面板**（可滚动）：从上到下依次为机器人选择器 → 选中机器人详情面板 → 最近告警列表
- **点击地图上的机器人 Marker** → 右侧面板自动切换到该机器人详情
- **点击右侧机器人卡片** → 地图视角聚焦到该机器人，摄像头小窗切换为该机器人画面
- **底部状态栏**：全局统计概览，始终可见

**组件清单**：
- `GISMap` — Leaflet 全功能地图（占左侧 60%，机器人 Marker 实时更新、轨迹回放、隐患标注）
- `CameraPip` — 地图内嵌画中画视频窗（可见光/红外切换，点击可展开为大图）
- `RobotCardGroup` — 机器人卡片组（右上，横向排列，选中态高亮）
- `RobotDetailPanel` — 选中机器人遥测详情（电量条/进度环/指标网格）
- `RecentAlertMiniList` — 最近告警缩略列表（可点击跳转告警中心）
- `BottomStatusBar` — 底部全局状态栏（在线统计 + 今日里程 + 告警计数）

### 5.4 告警中心 `/alerts` (AlertPage)

```
┌─────────────────────────────────────────────────────────────┐
│ 🔔 告警中心                          筛选: [等级▾] [类型▾] [时间▾] │
├─────────────────────────────────────────────────────────────┤
│ 统计条: P0紧急(3) | P1严重(5) | P2一般(12) | P3提示(8)     │
├───────────┬─────────────────────────────────────────────────┤
│           │                                                  │
│ 告警列表   │              告警详情面板                         │
│           │                                                  │
│ 🔴 14:32  │  ┌─────────────────────────────────────┐       │
│ 异常高温   │  │ 告警等级: P1 严重                     │       │
│ 图书馆3F  │  │ 告警类型: 异常高温                     │       │
│ ───────── │  │ 发现时间: 2027-01-15 14:32:18         │       │
│ 🟠 13:15  │  │ 发现位置: 图书馆三楼东侧               │       │
│ 设施破损   │  │ 机器人: 哨兵-01                       │       │
│ 操场跑道  │  │                                       │       │
│ ───────── │  │  [现场截图]                           │       │
│ 🔵 12:08  │  │                                       │       │
│ 人员聚集   │  │  AI 研判:                             │       │
│ 食堂门口  │  │  "检测到该区域温度超出正常范围..."      │       │
│ ───────── │  │                                       │       │
│           │  │  处理状态: ● 已处理 / ○ 待处理         │       │
│           │  │  [标记已处理] [推送安保] [忽略]        │       │
│           │  └─────────────────────────────────────┘       │
└───────────┴─────────────────────────────────────────────────┘
```

**组件清单**：
- `AlertStatsBar` — 分级告警统计条
- `AlertListPanel` — 告警列表（左栏，虚拟滚动）
- `AlertDetailPanel` — 详情面板（右栏，含截图预览 + AI 研判文本）
- `AlertActions` — 处理操作按钮组

### 5.5 巡检历史 `/history` (HistoryPage)

```
┌─────────────────────────────────────────────────────────────┐
│ 📋 巡检历史                    [日期选择器] [机器人▾] [导出]  │
├─────────────────────────────────────────────────────────────┤
│ 上半部分:                                                     │
│ ┌──────────────────────────────────────────┐                │
│ │ 巡检记录表格 (Ant Table 全功能)            │                │
│ │ 时间 | 机器人 | 路线 | 里程 | 隐患数 | 状态│                │
│ │ ...                                       │                │
│ └──────────────────────────────────────────┘                │
├─────────────────────────────────────────────────────────────┤
│ 下半部分:                                                     │
│ ┌─────────────────────┐  ┌─────────────────────┐           │
│ │ 巡检趋势图            │  │ 隐患发现趋势          │           │
│ │ (月度里程/次数柱状图)  │  │ (分级告警趋势折线图)   │           │
│ └─────────────────────┘  └─────────────────────┘           │
└─────────────────────────────────────────────────────────────┘
```

**组件清单**：
- `InspectionTable` — Ant Table（分页/排序/筛选/导出）
- `MonthlyTrendChart` — Recharts 柱状图
- `AlertTrendByLevel` — Recharts 多线折线图

### 5.6 任务管理 `/tasks` (TaskPage)

```
┌─────────────────────────────────────────────────────────────┐
│ 📝 任务管理                       [+ 新建任务] [批量调度]      │
├─────────────────────────────────────────────────────────────┤
│ ┌────────────┐ ┌──────────────────────────────────────────┐  │
│ │ 任务队列     │ │ 任务详情 / 新建任务表单                    │  │
│ │            │ │                                          │  │
│ │ ● 常规巡检  │ │ 任务名称: [________________]             │  │
│ │   每日08:00 │ │ 执行机器人: [哨兵-01 ▾]                  │  │
│ │ ○ 重点区域  │ │ 巡检区域: [操场 ▾] [图书馆 ▾] [+添加]    │  │
│ │   每日14:00 │ │ 优先级: ○ 常规  ○ 重点  ○ 紧急           │  │
│ │ ○ 夜间巡更  │ │ 指令描述:                                │  │
│ │   每日22:00 │ │ "晚上去实验室区域重点巡查电器设备"          │  │
│ │            │ │                                          │  │
│ │            │ │  [保存] [立即执行]                          │  │
│ └────────────┘ └──────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

**组件清单**：
- `TaskQueueList` — 任务队列（左栏列表）
- `TaskForm` — 任务表单（右栏，支持自然语言指令输入）
- `RobotSelect` — 机器人多选组件

### 5.7 系统设置 `/system` (SystemPage)

```
┌─────────────────────────────────────────────────────────────┐
│ ⚙️ 系统设置                                                  │
├─────────────────────────────────────────────────────────────┤
│ [机器人管理] [用户管理] [告警规则] [通信配置] [系统日志]       │
│ (Ant Tabs 选项卡切换)                                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   机器人列表 (Ant Table)                                     │
│   编号 | 名称 | IP | 状态 | 电量 | 固件版本 | 最后在线 | 操作  │
│   ...                                                       │
│                                                             │
│   [+ 添加机器人]                                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 六、数据流架构

```
┌────────────────┐       MQTT         ┌─────────────────┐
│  哨兵机器人      │ ──── 遥测数据 ──→  │  Flask Backend   │
│  (Edge)         │ ←─── 指令下发 ──── │                  │
│                 │                   │  /api/robot/*    │
│  传感器/Camera   │ ──── HTTP/RTSP ─→ │  /api/alerts/*   │
│                 │                   │  /api/tasks/*    │
└────────────────┘       WebSocket   │  /api/history/*  │
                           ↕          │  WebSocket       │
                          告警推送     └────────┬────────┘
                                               │ REST API
                                    ┌──────────▼────────┐
                                    │   React SPA        │
                                    │   localhost:5173   │
                                    │                    │
                                    │   Axios 轮询       │
                                    │   WebSocket 订阅   │
                                    │   (告警/状态)       │
                                    └───────────────────┘
```

### 6.1 数据传输协议

| 数据类型 | 协议 | 频率 | 方向 |
|---|---|---|---|
| 机器人遥测（位置/电量/状态） | MQTT → Flask → WebSocket | 每 2s | 机器→平台 |
| 实时告警推送 | WebSocket | 实时 | 后端→前端 |
| 视频流（可见光/红外） | RTSP/WebRTC | 持续 | 机器→前端 |
| 巡检记录/历史 | REST API | 按需 | 前端↔后端 |
| 任务指令下发 | REST API → MQTT | 按需 | 前端→机器 |
| AI 对话 | REST API (SSE) | 按需 | 前端↔后端↔DeepSeek |

---

## 七、API 蓝图设计

| 蓝图 | 端点前缀 | 核心接口 |
|---|---|---|
| `robot_bp` | `/api/robot` | `GET /status`, `GET /:id/telemetry`, `POST /:id/command` |
| `alert_bp` | `/api/alerts` | `GET /list`, `GET /:id`, `PUT /:id/resolve`, `WS /stream` |
| `task_bp` | `/api/tasks` | `GET /list`, `POST /create`, `PUT /:id`, `DELETE /:id` |
| `history_bp` | `/api/history` | `GET /inspections`, `GET /stats`, `GET /trends` |
| `auth_bp` | `/api/auth` | `POST /login`, `POST /logout`, `GET /me` |
| `system_bp` | `/api/system` | `GET /robots`, `POST /robots`, `PUT /config` |
| `chat_bp` | `/api/chat` | `POST /completion`, `GET /qa-history` |

---

## 八、前端组件树

```
App
├── AuthProvider (Context)
│   ├── LoginPage
│   └── ProtectedLayout
│       ├── PlatformShell
│       │   ├── TopBar
│       │   │   ├── BrandLogo
│       │   │   ├── NavMenu (胶囊导航)
│       │   │   ├── AlertBadge (未处理告警数)
│       │   │   └── UserDropdown
│       │   └── MainContent
│       │       ├── DashboardPage
│       │       │   ├── StatsCard ×4
│       │       │   ├── AlertTrendChart
│       │       │   ├── RiskTypePieChart
│       │       │   ├── RecentAlertTable
│       │       │   ├── RobotStatusCards
│       │       │   └── MiniMap
│       │       ├── MonitorPage
│       │       │   ├── GISMap (Leaflet)
│       │       │   ├── CameraFeed
│       │       │   ├── RobotSelector
│       │       │   ├── RobotDetailPanel
│       │       │   └── AlertTicker
│       │       ├── AlertPage
│       │       │   ├── AlertStatsBar
│       │       │   ├── AlertListPanel
│       │       │   ├── AlertDetailPanel
│       │       │   └── AlertActions
│       │       ├── HistoryPage
│       │       │   ├── InspectionTable
│       │       │   ├── MonthlyTrendChart
│       │       │   └── AlertTrendByLevel
│       │       ├── TaskPage
│       │       │   ├── TaskQueueList
│       │       │   └── TaskForm
│       │       └── SystemPage
│       │           ├── RobotManageTab
│       │           ├── UserManageTab
│       │           ├── AlertRuleTab
│       │           ├── CommConfigTab
│       │           └── SystemLogTab
├── WebSocketProvider (Context)
│   └── useRealtime (Hook: 订阅机器人状态 + 告警推送)
└── ThemeProvider (CSS Variables)
```

---

## 九、CSS 自定义组件（BEM 命名）

沿用健康监测系统的 CSS 架构，调整为安防主题：

| 组件类名 | 用途 |
|---|---|
| `.platform-shell` | 全局布局 Shell |
| `.platform-shell__topbar` | 顶部导航栏 (sticky + backdrop blur) |
| `.platform-shell__nav-button` | 胶囊导航按钮 |
| `.platform-shell__nav-button--active` | 当前活跃导航 |
| `.page-header` | 页面标题区 |
| `.app-panel` | 通用卡片面板 |
| `.app-panel--alert` | 告警卡片变体（左侧色条标识等级） |
| `.stats-card` | 统计指标卡 |
| `.stats-card--critical` | 紧急统计卡（红底） |
| `.status-dot` | 在线状态指示灯（绿/黄/红/灰） |
| `.alert-level-badge` | 告警等级徽标 |
| `.robot-telemetry-bar` | 机器人遥测进度条 |
| `.gis-map-container` | 地图容器 |
| `.alert-ticker` | 底部告警滚动条 |
| `.camera-feed` | 视频流容器 |

---

## 十、目录结构

```
campus-guard-platform/
│
├── frontend/                        # React SPA
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx                 # 入口
│       ├── App.jsx                  # 路由 + Provider
│       ├── assets/
│       │   └── app-theme.css        # CSS 变量 + BEM 组件
│       ├── components/              # 通用组件
│       │   ├── PlatformShell.jsx    # 全局布局壳
│       │   ├── TopBar.jsx           # 顶部导航
│       │   ├── NavMenu.jsx          # 胶囊导航
│       │   ├── PageHeader.jsx       # 页面标题
│       │   ├── AppPanel.jsx         # 通用面板卡片
│       │   ├── StatsCard.jsx        # 统计指标卡
│       │   ├── StatusDot.jsx        # 在线状态点
│       │   └── AlertBadge.jsx       # 告警徽标
│       ├── pages/
│       │   ├── LoginPage.jsx
│       │   ├── DashboardPage.jsx
│       │   ├── MonitorPage.jsx
│       │   ├── AlertPage.jsx
│       │   ├── HistoryPage.jsx
│       │   ├── TaskPage.jsx
│       │   └── SystemPage.jsx
│       ├── hooks/
│       │   ├── useRealtime.js       # WebSocket 订阅
│       │   ├── useRobotStatus.js    # 机器人状态轮询
│       │   └── useAlerts.js         # 告警数据
│       ├── services/
│       │   ├── api.js               # Axios 实例
│       │   ├── robotService.js      # 机器人 API
│       │   ├── alertService.js      # 告警 API
│       │   ├── taskService.js       # 任务 API
│       │   └── historyService.js    # 历史 API
│       ├── store/
│       │   ├── AuthContext.jsx      # 认证上下文
│       │   └── WebSocketContext.jsx # WS 上下文
│       └── utils/
│           ├── constants.js         # 告警等级映射/颜色映射
│           └── formatters.js        # 日期/数值格式化
│
├── backend/                         # Flask API
│   ├── requirements.txt
│   ├── .env.example
│   └── api/
│       ├── app.py                   # Flask 工厂入口
│       ├── routes/
│       │   ├── __init__.py
│       │   ├── auth_routes.py
│       │   ├── robot_routes.py
│       │   ├── alert_routes.py
│       │   ├── task_routes.py
│       │   ├── history_routes.py
│       │   ├── system_routes.py
│       │   └── chat_routes.py
│       ├── services/
│       │   ├── __init__.py
│       │   ├── robot_service.py     # 机器人状态管理
│       │   ├── alert_service.py     # 告警规则引擎 + 分级
│       │   ├── task_service.py      # 任务调度
│       │   ├── history_service.py   # 巡检数据存取
│       │   ├── ws_service.py        # WebSocket 推送
│       │   ├── ai_client.py         # DeepSeek/VLM 调用
│       │   └── mqtt_client.py       # MQTT 对接
│       └── utils/
│           ├── __init__.py
│           ├── database.py
│           └── json_store.py
│
├── .env                             # 环境变量
├── .gitignore
└── README.md
```

---

## 十一、与健康监测系统的复用对照

| 健康监测系统模块 | → | 巡检管理系统模块 | 复用程度 |
|---|---|---|---|
| `PlatformShell` + `TopBar` | → | 同结构，换色 + 换导航 | 80% 复用 |
| `StatsCard` | → | 同组件，换指标 | 90% 复用 |
| `AppPanel` | → | 同组件，加告警色条 | 85% 复用 |
| `RealtimeMonitorPage` | → | `MonitorPage` (GIS 替代体征面板) | 40% 重构 |
| 体征规则引擎 | → | 告警分级规则引擎 | 60% 参考 |
| DeepSeek 健康分析 | → | DeepSeek 隐患语义分析 | 70% 复用 |
| `DashboardPage` | → | `DashboardPage` | 50% 参考 |
| `HistoryPage` | → | `HistoryPage` | 70% 参考 |
| 守护联系人 → 邮件 | → | 告警推送 → WebSocket + 安保通知 | 50% 参考 |
| 签到系统 | → | 移除（不需要） | 0% |
| 健康表单 | → | 任务表单（自然语言指令） | 30% 参考 |
| Recharts 图表 | → | 同库，换数据源 | 90% 复用 |

---

## 十二、下一步行动计划

1. **确认此规划** → 你审阅后提出修改意见
2. **搭建项目脚手架** → `npm create vite@latest` + Flask 入口
3. **设计系统落地** → CSS 变量 + BEM 组件 + Ant Design 主题覆盖
4. **页面开发顺序**：
   - Phase 1：`PlatformShell` + 路由框架 + `LoginPage`
   - Phase 2：`DashboardPage`（统计卡片 + 图表）
   - Phase 3：`MonitorPage`（GIS 地图 + 视频流 + 遥测面板）
   - Phase 4：`AlertPage`（告警中心 + 分级处理）
   - Phase 5：`HistoryPage` + `TaskPage`
   - Phase 6：`SystemPage` + WebSocket 集成
5. **后端 API 开发** → Flask 蓝图 + MQTT 对接
6. **联调测试** → 模拟机器人数据 → 全链路打通
