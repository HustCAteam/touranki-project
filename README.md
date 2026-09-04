# 幻想郷闘乱記 / Gensokyo Touranki Reconstruction

这是一个面向校内、非商业游玩的 clean-room 历史桌游重建项目。仓库同时追求两件事：尽可能诚实地恢复 2012 年《幻想郷闘乱記》的可证信息，以及在缺失信息不被伪装成史实的前提下做出可玩的项目版本。

## 当前状态

仓库骨架、三层规范数据、Electron 前后端分离薄原型和最小确定性领域引擎已经建立。下一项可领取工作是 `ENG-002`：为权威状态实现不会泄漏身份和私有信息的观察者投影视图。准确状态以 [`docs/status/current.yaml`](docs/status/current.yaml) 为准，任务验收条件见 [`docs/BACKLOG.md`](docs/BACKLOG.md)。

## 产品方向

目标成品采用前后端分离架构，并以类似线上桌游客户端的 Electron 桌面应用作为第一发行形态：

- 后端维护权威游戏状态、随机数、隐藏信息和规则判定；
- 前端只接收当前玩家有权看到的投影视图，不持有完整秘密状态；
- Electron 负责桌面集成与分发，游戏 UI 保持浏览器可运行，便于复用为 Web 客户端；
- 单机、局域网和在线服务器如何组合，以及实时房间协议，仍由后续任务明确。

当前工程已选定 pnpm、strict TypeScript、React/Vite、Node 和 Electron；详见 [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)。

## 三条严格分离的轨道

| 轨道 | 目录 | 可以放什么 | 不可以做什么 |
|---|---|---|---|
| 历史事实 | `data/historical/` | 有来源支持的 2012 年原作事实 | 用推断补空缺 |
| 高置信重建 | `data/reconstruction/` | 明确标注依据的系统重建 | 宣称为原版规则 |
| 可玩项目重建 | `data/playable/` | 为完整可玩性原创的规则与内容 | 作为历史证据或静默 fallback |

初始网页聊天产出的混合 YAML 已保存在 `research/catalog/`，仅作为待整理的“主张目录”，不能直接当作运行时权威数据。旧版长说明保存在 `docs/legacy/`，不再是工作入口。

## 新 Agent 的最短恢复路径

```text
README.md
  -> docs/status/current.yaml
  -> docs/BACKLOG.md
  -> docs/DECISIONS.md
  -> 任务直接依赖文件
  -> python3 scripts/check_repo.py
```

完整接力规则见 [`AGENTS.md`](AGENTS.md)，日常流程见 [`docs/WORKFLOW.md`](docs/WORKFLOW.md)。这几份文件共同取代对聊天上下文的依赖。

## 目录

```text
assets/                 素材政策与未审核导入区
data/
  historical/           历史事实
  reconstruction/       高置信重建
  playable/             可玩项目重建
docs/
  status/               当前唯一接力状态
  handoffs/             未完成工作的详细交接模板
  decisions/            较长决策记录
  legacy/               初始文档快照，非权威入口
research/catalog/       初始证据与混合主张目录
schemas/                三层规范数据的 JSON Schema
spec/                    纯工程规格；规范化后的行为规格待建立
scripts/                 仓库契约校验
tests/                   仓库契约测试；以后也放游戏测试
```

## 本地验收

```bash
pnpm install
pnpm setup:desktop
pnpm check
```

开发启动：

```bash
pnpm dev:web       # 浏览器 + 独立权威后端
pnpm dev:desktop   # Electron + 同一 Web UI + 独立权威后端
```

仅验证仓库的数据与文档契约时仍可运行：

```bash
python3 scripts/check_repo.py
python3 -m unittest discover -s tests -v
```

校验通过只说明仓库契约、YAML 和文档链接有效，不代表历史考据已完成，也不代表游戏已经可玩。
