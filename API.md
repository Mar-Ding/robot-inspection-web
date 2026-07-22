# CampusGuard API 约定

## 通用返回结构

成功：`{ "ok": true, "data": ..., "meta": ..., "error": null }`

失败：`{ "ok": false, "data": null, "meta": null, "error": { "code": "...", "message": "..." } }`

所有接口均需登录；用户管理接口仅允许管理员访问。写入操作在服务端校验，不能依赖前端隐藏按钮控制权限。

## 已实现接口

| 方法 | 路径 | 权限 | 说明 |
| --- | --- | --- | --- |
| GET | `/api/dashboard` | 登录用户 | 获取仪表盘聚合数据 |
| GET | `/api/history` | 登录用户 | 获取巡检历史列表 |
| GET | `/api/history/:id` | 登录用户 | 获取单条巡检详情 |
| GET | `/api/users` | 管理员 | 获取用户和审计日志 |
| PATCH | `/api/users/:id` | 管理员 | 修改角色或账号状态 |

## 用户更新示例

```json
{ "role": "operator", "status": "active" }
```

角色值：`admin`、`operator`、`viewer`。账号状态：`active`、`disabled`。

## 数据来源

生产环境优先读取 Cloudflare D1。数据库尚未录入数据时，读取统一演示数据，保证页面可预览；正式联调后应由机器人与业务接口持续写入 D1。
