# ADR-0007: Atomic canonical data layers

- Date: 2026-09-05
- Status: accepted

## Context

初始 YAML 经常在同一对象里混合多个证据等级。例如角色存在可能由官方资料确认，HP 只出现在同期二手讨论，而能力仍未知。把整个对象标成一个 provenance 会丢失这种边界，也容易让实现用重建值填补史实空缺。

## Decision

规范数据使用原子条目：

```text
subject + field = value
```

- `data/historical/` 的每个条目都引用已注册来源和 evidence scope；
- `data/reconstruction/` 的每个条目都引用参考来源、历史设计关系事实和重建理由；
- `data/playable/` 的每个条目都明确披露为项目重建并说明设计目的；
- 无可靠值的字段不进入 canonical data，而是留在 `research/open-questions.yaml`；
- 调用方必须显式选择数据层，不允许在历史值缺失时自动回退到重建层。

JSON Schema 描述文件位于 `schemas/`，仓库校验脚本执行当前项目依赖的核心不变量。

## Consequences

同一实体需要由多个条目组合，读取比单个嵌套 YAML 多一步；换来的好处是每个值的证据边界可测试、可显示、可独立升级。未来若构建领域对象，应通过受测的数据装配器完成，不得让 UI 或引擎直接读取混合 research catalog。
