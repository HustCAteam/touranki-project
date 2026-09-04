# ADR-0001: Repository-backed agent handoff

- Date: 2026-09-05
- Status: accepted

## Context

初始仓库只有一组编号 YAML、一个 1200 余行 Agent 任务说明，以及根目录中的本地图片导入。它们包含有价值的启动信息，但没有“当前做到哪里、下一步是什么、什么已经验证”的唯一答案。新 Agent 必须依赖旧聊天才能判断现场。

## Decision

采用仓库内接力协议：

- `README.md` 只负责定位和当前阶段摘要；
- `docs/status/current.yaml` 是唯一机器可读接力状态；
- `docs/BACKLOG.md` 用稳定 ID、依赖和完成定义约束任务；
- `docs/DECISIONS.md` 保存跨会话选择；
- `scripts/check_repo.py` 校验目录契约、YAML 和相对链接；
- 初始混合资料与旧提示降级为 research/legacy 输入，而非当前权威状态。

## Consequences

任何 Agent 都应能在不读取聊天记录的情况下恢复项目方向。代价是每次结束工作前必须维护少量状态文件；如果不维护，校验可能仍通过，但状态的更新时间和验收说明会暴露陈旧风险。
