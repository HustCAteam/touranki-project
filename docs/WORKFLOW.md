# Agent workflow

本流程的目标不是保存某个 Agent 的思维过程，而是把继续工作所需的最小事实写回仓库。

## 开始

1. 按 `AGENTS.md` 的顺序读取入口文件。
2. 运行仓库校验和 `git status --short --branch`。
3. 从 `docs/BACKLOG.md` 领取一个 `ready` 任务；若已有 `in_progress` 任务，优先续做或明确退回。
4. 只读取该任务列出的输入，避免把 legacy 文档误当当前要求。
5. 若状态文件与实际文件或测试冲突，先记录差异，再以实际证据修正状态。

## 工作中

- 历史资料只新增观察、来源和可信度变化，不覆盖旧证据。
- 重建数据要说明依据；可玩性补全要使用单独文件和 `project_reconstruction`。
- 遇到未知值保留 `null` / `unknown`，由调用方显式选择是否加载可玩层。
- 新的跨模块约束写入 `docs/DECISIONS.md`；需要长论证时新增一份 ADR。
- 任务范围变大时拆出新的稳定任务 ID，而不是把当前任务变成无限待办。

## 结束或切换 Agent 前

1. 运行任务自己的验收，再运行 `python3 scripts/check_repo.py`。
2. 更新 `docs/BACKLOG.md` 的状态与验收记录。
3. 更新 `docs/status/current.yaml` 的时间、当前焦点、下一步和已验证项。
4. 只有在工作未完成且 diff 本身不足以解释现场时，复制
   `docs/handoffs/TEMPLATE.md` 写一份交接记录，并在 `current.yaml` 中链接。
5. 明确列出未验证项。静态检查、单元测试和端到端试玩必须分别报告。

## 任务状态

- `ready`：依赖已满足，可直接领取。
- `in_progress`：有未完成工作，状态文件必须给出恢复点。
- `blocked`：有明确外部依赖或待用户决定事项。
- `done`：验收条件均有证据，不只是“写过代码”。

同一时刻最多保留一个 `in_progress` 任务，避免两个 Agent 对“当前工作”产生不同理解。

## 数据提升流程

```text
新资料
  -> research/catalog 中新增来源与逐字段主张
  -> 检查证据强度和冲突
  -> 历史事实 / 高置信重建 / 可玩项目重建（三选一）
  -> 对应 data 目录
  -> schema + 测试 + 决策记录
```

从 `research/catalog/` 提升到 `data/historical/` 必须能追溯来源。无法判断时保持在 research 层，不做默认值。
