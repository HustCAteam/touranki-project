# Backlog

状态枚举：`ready` / `in_progress` / `blocked` / `done`。本文件只保留可执行任务；宽泛愿望拆成有验收边界的小任务。

| ID | 状态 | 任务 | 依赖 | 完成定义 |
|---|---|---|---|---|
| FOUND-001 | done | 建立无状态 Agent 接力骨架 | 无 | 有唯一入口、机器可读状态、决策日志、任务板、素材隔离和自动校验 |
| DATA-001 | done | 把初始混合主张提升为三层规范数据 | FOUND-001 | `data/` 三层均有 schema；每条历史事实可追源；未知值无 fallback；catalog 不再被实现直接读取 |
| ARCH-001 | done | 固化前后端分离与 Electron 产品架构 | FOUND-001 | RFC 明确领域引擎、权威服务、客户端投影、共享协议和 Electron 壳边界；用最小原型验证同一 UI 可在浏览器与 Electron 中启动；未决项有显式结论或 blocker |
| DATA-002 | blocked | 审核本地卡图导入与去重方案 | 用户确认素材来源与使用权；DATA-001 | 为每个包记录来源/许可/类别；用户决定保留、去重及是否使用 Git LFS |
| ENG-001 | ready | 建立最小确定性引擎骨架 | DATA-001、ARCH-001 | 核心对象、种子骰子、状态机、序列化和基础单测通过；领域层不依赖 Electron 或具体网络协议 |
| ENG-002 | blocked | 实现隐藏信息投影视图 | ENG-001 | owner/public/source-target/secret 视图测试证明无身份和私牌泄漏 |
| GAME-001 | blocked | 实现最小可玩回合 | ENG-001、ENG-002 | 4 人局可完成移动、地点行动、攻击、伤害、死亡与胜利检查的无 UI 流程 |
| APP-001 | blocked | 建立 Electron 桌面壳与可复用 Web 客户端 | ARCH-001、GAME-001 | 同一前端可在浏览器和 Electron renderer 中运行；Electron 只通过受限桥接访问桌面能力；三个桌面平台的构建策略有记录 |
| NET-001 | blocked | 实现在线房间与断线恢复 | ARCH-001、GAME-001 | 服务端权威房间、重连、操作序号、版本协商和玩家可见状态投影均有集成测试 |

## DATA-001 工作包

输入：

- `research/catalog/*.yaml`
- `research/catalog/rules.yaml`
- `spec/engine/effect-schema.yaml`
- `docs/legacy/initial-agent-brief.md`（仅用于发现遗漏要求）

建议切片：

1. 定义三层共同 schema 和引用格式。
2. 先迁移游戏元数据、来源和组件数量。
3. 再迁移地点、角色、牌堆；逐字段保留 unknown。
4. 最后把可玩测试模板移入 `data/playable/`，禁止运行时自动回退。

验收命令至少包括：

```bash
python3 scripts/check_repo.py
python3 -m unittest discover -s tests -v
```

## ENG-001 工作包

输入：

- `data/reconstruction/core-rules.yaml`
- `data/reconstruction/locations.yaml`
- `data/reconstruction/information.yaml`
- `spec/engine/effect-schema.yaml`
- `packages/domain/`
- `docs/ARCHITECTURE.md`

实现边界：

1. 建立不依赖文件系统、网络、DOM 或 Electron 的领域对象与纯 reducer。
2. 使用显式 seed 的可序列化随机流；相同初态和命令必须得到相同结果。
3. 先实现回合阶段、骰子、移动、累计伤害和死亡骨架，不自行补 Boss 胜利条件或 3 人配置。
4. canonical data 的装配放在独立适配层；domain 不读取 `research/catalog/`。
5. 用单元测试覆盖合法状态转换、非法命令、确定性和 JSON 往返。
