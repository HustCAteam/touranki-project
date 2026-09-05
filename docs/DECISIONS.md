# Decision log

此日志按时间追加。不要无痕改写旧决策；若推翻旧决策，新增一条并写 `supersedes`。

| ID | 日期 | 状态 | 决策 |
|---|---|---|---|
| ADR-0001 | 2026-09-05 | accepted | 仓库以根 README、机器可读 current state、稳定任务 ID 和验收脚本作为跨 Agent 接力面。 |
| ADR-0002 | 2026-09-05 | accepted | 初始 YAML 属于混合主张目录，移至 `research/catalog/`；在 DATA-001 完成前不得作为运行时权威数据。 |
| ADR-0003 | 2026-09-05 | accepted | 规范数据按 historical / reconstruction / playable 三目录物理隔离；未知历史值不得由可玩层静默补全。 |
| ADR-0004 | 2026-09-05 | accepted | 两个未跟踪图片包原样移入忽略的 `assets/inbox/`；完成来源、许可和去重决策前不提交、不删除。 |
| ADR-0005 | 2026-09-05 | accepted | 编号初始说明移入 `docs/legacy/`，仅作启动记录，避免新 Agent 把过期长提示当当前状态。 |
| ADR-0006 | 2026-09-05 | accepted | 目标产品采用前后端分离；权威游戏服务独立于 UI；首要客户端为 Electron 桌面应用，同时保持前端可复用于浏览器。具体框架、协议和部署方式由 ARCH-001 决定。 |
| ADR-0007 | 2026-09-05 | accepted | 三层规范数据采用原子 `subject + field = value` 条目；每条只有一个 provenance。unknown 留在 research open questions，运行时不得静默跨层 fallback。 |
| ADR-0008 | 2026-09-05 | accepted | 工程采用 pnpm + strict TypeScript monorepo；React/Vite UI 同时供浏览器与 Electron 使用；Node 服务端持有权威状态；Electron renderer 保持沙箱和最小只读桥接。 |
| ADR-0009 | 2026-09-05 | accepted | 领域引擎采用纯 reducer 与版本化可序列化随机流；移动及攻击范围按版图槽位建模，未确认的点数映射必须由外部显式装配。 |
| ADR-0010 | 2026-09-05 | accepted | 项目迁移到 HustCAteam 四仓架构并改为 PWA-first；Electron 只作为明确能力缺口出现时的可选壳。 |
| ADR-0011 | 2026-09-05 | accepted | 首版采用 React/TypeScript/Vite PWA + Node 权威 HTTP 服务 + 纯 TS 引擎；完成原创四人机器人 Demo，细节见 decisions/0006-demo-stack.md。 |

较长背景与后果见 [`decisions/0001-stateless-agent-handoff.md`](decisions/0001-stateless-agent-handoff.md)。
产品架构方向见 [`decisions/0002-electron-product-direction.md`](decisions/0002-electron-product-direction.md)。
数据分层决策见 [`decisions/0003-atomic-data-layers.md`](decisions/0003-atomic-data-layers.md)。
工程边界和技术栈见 [`ARCHITECTURE.md`](ARCHITECTURE.md)。
确定性引擎决策见 [`decisions/0004-deterministic-domain-engine.md`](decisions/0004-deterministic-domain-engine.md)。
PWA 与 Multirepo 决策见 [`decisions/0005-pwa-multirepo.md`](decisions/0005-pwa-multirepo.md)。
