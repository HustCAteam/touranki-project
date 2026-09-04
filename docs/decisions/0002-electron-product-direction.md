# ADR-0006: Frontend/backend separation with an Electron client

- Date: 2026-09-05
- Status: accepted direction; implementation details pending ARCH-001

## Context

目标体验接近成熟线上桌游客户端：操作流畅、隐藏信息可靠、便于联机，并能覆盖多个桌面平台。用户明确偏好前后端分离，最终成品优先做成 Electron 应用。

## Decision

采用以下长期边界：

```text
domain engine
  -> authoritative game service
      -> player-specific view / command protocol
          -> reusable web UI
              -> Electron desktop shell
```

- 领域引擎是确定性的规则核心，不依赖 Electron、DOM 或具体网络库。
- 权威服务持有完整牌库、未公开角色、随机数和胜负判定。
- 客户端永远只收到当前玩家有权看到的投影视图，并向服务端提交命令，而不是直接修改游戏状态。
- 前端主体保持浏览器兼容；Electron 提供桌面窗口、安装包、更新及必要的受限系统能力。
- Electron renderer 不承担游戏权威，也不直接获得服务端秘密状态。

## Why this fits the project

- 隐藏身份游戏需要在架构层阻止信息泄漏，而不只是依赖 UI 隐藏元素。
- Web UI 与 Electron 壳分开后，可以复用交互层，避免桌面版和浏览器版形成两套规则实现。
- 独立领域引擎便于做确定性回放、自动测试和未来服务端扩展。

## Not decided yet

以下内容不能由本 ADR 自动推导：

- React、Vue 或其他前端方案；
- WebSocket、HTTP 或进程内桥接的具体组合；
- 在线专用服务器、房主托管、局域网及离线模式的优先级；
- Electron 构建、签名、自动更新和账号体系；
- 视觉风格及“类似雀魂”具体指哪些交互特征。

这些问题属于 `ARCH-001`。该任务应先形成 RFC 和薄原型，再锁定技术栈，避免产品方向被误写成未经验证的实现结论。
