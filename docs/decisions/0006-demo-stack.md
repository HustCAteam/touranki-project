# ADR-0011 · 首版技术栈与可玩 Demo

日期：2026-09-05。状态：accepted for first playable iteration。
关联任务：DEMO-001。细化 ADR-0010；替代 ADR-0008 中仍残留的 monorepo/Electron 主线描述。

## 选型

| 层 | 当前选择 | 原因及后续边界 |
|---|---|---|
| 客户端 | React 19 + strict TypeScript + Vite 8 | 回合制牌桌以状态交互为主，复用已有实现；目前无需 SSR |
| 表现 | HTML/CSS + 原创内联 SVG | 响应式、键盘可操作；复杂粒子/动画需求出现后再评估 PixiJS |
| 发行 | PWA | 公共外壳可安装/缓存；联网服务保管对局 |
| 规则 | 纯 TypeScript 确定性引擎 | core 独占规则和随机流，可复现实验及投影测试 |
| 服务端 | Node.js 24 LTS 作为 CI/部署基线，TypeScript；Demo 使用 node:http | 一个进程即可验证真实权威对局，不增加尚无用途的框架依赖 |
| 通信 | 带 demoVersion、gameId、revision 的 HTTP JSON 命令 | 一人加机器人可以请求后返回完整观察者快照；真人房间阶段再选 WebSocket 推送 |
| 状态存储 | 有容量/过期限制的进程内会话 | Demo 无账号；持久化房间和账号出现后再选数据库（候选 PostgreSQL），当前未引入 |
| 工具与测试 | pnpm 11、Node test runner、Playwright | 锁定依赖、核心模拟、真实 HTTP 和浏览器验收 |
| 仓库 | project/core/server/web 四仓 | core 发布精确版本，消费者锁定，不跨仓导入源代码 |

React 官方支持用 Vite 构建独立客户端，适用于这里的独立权威后端场景：
[React 文档](https://react.dev/learn/build-a-react-app-from-scratch)、
[Vite 后端集成](https://vite.dev/guide/backend-integration)、
[Node 发布周期](https://github.com/nodejs/Release)。
这是一版可验证的技术基线，性能需求和团队维护反馈可以通过新 ADR 调整。

## Demo 的明确范围

四人（人类固定 p0 + 三个机器人）、隐藏的双阵营、地图移动、地点补给、三种术牌、攻击、退场、胜负结算和重新开局。
角色、地点、数值、卡牌及阵营规则为项目原创；不声明为 2012 原作还原。
规则规范位于 core 的 `spec/demo-rules.md`，运行时实现不读取研究目录或未知历史字段。

Demo 以独立模块添加，0.2.0 的 system v1 和基础引擎 API 向后兼容。
通用 ENG-002/GAME-001 与真人房间 NET-001/WEB-001 仍未完成，不用 Demo 验收冒充原作游戏完成。

## 隐藏信息与本地集成

HTTP-only 同站 Cookie 绑定房间与人类席位，浏览器不能指定 actor 或 RNG。
服务端只返回 `projectDemo` 白名单投影；机器人也从自身投影选行动，不读取对手阵营。
同一 Cookie 可刷新/多标签恢复；revision 拒绝过期或重复命令。对局两小时闲置过期，最多 128 个会话，服务重启会清空。
本机启动器只启动已安装的两个独立服务，不导入兄弟仓库游戏源文件。

pnpm 11.3 的版本例外按包名采用首个匹配项；消费者删除已不使用的 0.1.0 条目，只保留已审阅的 0.2.0 精确例外，避免新发布包的安装校验失败。

## 验收与下一步

验收入口和限制见 [DEMO.md](../DEMO.md)。先评估操作、节奏和规则，再决定真人房间、更多卡牌、持久化或表现层扩展的优先级。
