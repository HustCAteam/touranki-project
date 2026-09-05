# Cross-repository backlog

| ID | 状态 | 所属仓库 | 任务 | 完成定义 |
|---|---|---|---|---|
| MIG-001 | done | project/all | 迁移至 HustCAteam Multirepo | 四仓已创建；历史保留；独立 CI 通过；共享包可被消费者读取 |
| DEMO-001 | done | all | 确定初版技术栈并完成四人机器人 Demo | 浏览器开局、完整回合、手牌、胜负、刷新恢复；真实前后端及移动端验收 |
| ENG-002 | ready | core | 实现隐藏信息投影视图 | owner/public/source-target/secret 测试证明无身份和私牌泄漏 |
| GAME-001 | blocked | core | 实现最小可玩回合 | 依赖 ENG-002；4 人无 UI 回合测试通过 |
| NET-001 | blocked | server | 实现在线房间与断线恢复 | 依赖 GAME-001；房间、序号、重连和投影集成测试通过 |
| WEB-001 | blocked | web | 建立房间和游戏 UI | 依赖 ENG-002 和 NET-001；PWA 可完成一轮观察者交互 |
| DATA-002 | blocked | project/core | 审核素材来源与存储 | 用户确认来源、许可、去重和 Git LFS 策略 |
