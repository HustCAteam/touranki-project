# Cross-repository workflow

1. 从 `docs/BACKLOG.md` 选择一个任务并确认所属仓库。
2. 进入该仓库，读取其 README、AGENTS 和状态文件。
3. 一个任务只在一个仓库实现；跨仓变更拆成带依赖的任务。
4. core 先发布语义版本，server/web 再通过依赖升级 PR 消费。
5. 各仓独立验收通过后，在本仓 `repos.yaml` 记录集成版本。
6. 静态、单元、浏览器、在线集成证据分别报告，不互相替代。
