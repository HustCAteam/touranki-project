# 幻想乡闘乱记 / Touranki Project

这是幻想乡闘乱记 clean-room 历史重建和可玩项目的跨仓控制面。实现代码、规则资料与客户端已经拆入 HustCAteam 组织下的独立私有仓库；本仓只保留总任务、决策、交接规范、集成版本与未审核素材清单。

## 仓库地图

**开始试玩：** [Demo 启动与玩法](docs/DEMO.md)。技术栈基线和边界见 [ADR-0011](docs/decisions/0006-demo-stack.md)。

| 仓库 | 职责 |
|---|---|
| [touranki-core](https://github.com/HustCAteam/touranki-core) | 确定性领域引擎、共享协议、规范数据、schema、规则规格与研究证据 |
| [touranki-server](https://github.com/HustCAteam/touranki-server) | 权威房间服务、重连、存档与部署 |
| [touranki-web](https://github.com/HustCAteam/touranki-web) | React/Vite UI 与 PWA 首要发行形态 |

Electron 原型仍保留在迁移前标签 `pre-multirepo-20260905` 的历史中，但不再是当前发布主线。若 PWA 无法满足明确的系统能力需求，再建立可选桌面壳仓库。

## 新 Agent 的恢复路径

1. 阅读 `docs/status/current.yaml`、`docs/BACKLOG.md` 和 `docs/DECISIONS.md`；
2. 读取 `repos.yaml`，找到任务所属仓库和当前集成版本；
3. 在目标仓库再次读取其 `README.md`、`AGENTS.md` 与状态文件；
4. 运行 `python3 scripts/check_project.py`；
5. 只在一个仓库领取一个稳定任务 ID。

未审核图片仍不属于任何运行时仓库。来源、许可、去重和存储方案确认前，不得提交这些二进制素材。

---

> 🤖 2026-09-06：飞书播报机器人联调测试提交（此行可随时删除）
