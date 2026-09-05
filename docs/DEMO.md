# 雾夜结界 · 最小可玩 Demo

DEMO-001，2026-09-05。四仓集成，1 位玩家与 3 名机器人。所有试玩规则为项目原创简化，非原作规则定稿。

## 本机启动

四个仓库须并排位于同一目录。已经安装依赖后，从四仓的上层目录执行：

```bash
node touranki-project/scripts/demo.mjs
```

浏览器打开 `http://127.0.0.1:5173`，点击“进入结界”。Ctrl+C 同时停止前后端。
启动器会检查端口冲突；不会接管或终止已有进程。

生产构建与 PWA 验收方式：

```bash
cd touranki-web
pnpm build
cd ..
node touranki-project/scripts/demo.mjs --production
```

默认 web 5173 / server 8787，仅本机监听；可用 `TOURANKI_WEB_PORT` / `TOURANKI_SERVER_PORT` 调整。
Vite 开发和预览代理均将 `/api` 转给独立服务端。

## 新机器安装

推荐 Node.js 24 LTS（CI 基线），pnpm 11.3.0。当前本机 Node 26 也已通过验收。
GitHub 身份需要四仓读取权限和 domain/protocol 私有包的 Read 权限。
GitHub Packages 本地 npm 安装还需要 `read:packages` 授权；Actions 仓库授权与开发者个人授权不同。

在需要安装的终端临时设置凭据，不把 token 写入仓库或命令输出：

```bash
export NODE_AUTH_TOKEN="$(gh auth token)"
cd touranki-core
pnpm install --frozen-lockfile
cd ../touranki-server
pnpm install --frozen-lockfile
cd ../touranki-web
pnpm install --frozen-lockfile
unset NODE_AUTH_TOKEN
```

当前核心包为 `@hustcateam/domain@0.2.0`、`@hustcateam/protocol@0.2.0`，消费者使用已发布包。

## 怎么玩

1. 记住自己的守曦/逐夜身份。每阵营两人，起始只知道自己。
2. 掷骰移动；掷出 7 时点击地图选择其他地点。
3. 点击领取地点补给。神社/里巷回复体力，其他地点抽牌。
4. 可选择一张术牌，再点击旅人卡上的目标按钮。春息回复自己、灵击跨区伤害、窥月秘密查阵营。
5. 点击同色区域旅人上的“攻击”，或结束回合。攻击自动结束当前回合，三名机器人接着行动。
6. 消灭敌方阵营即可胜利。最长 48 个玩家回合，按阵营剩余体力结算。结束后可回看战报或再来一局。

刷新可恢复同一浏览器的对局；另一台设备/新浏览器是独立对局。机器人可能误判并攻击同伴。
手机选择术牌后会定位到旅人卡以便选目标。

## 验收证据

- core：100 个种子的四人完整对局均有限结束；确定性/不修改输入、隐藏身份/手牌/随机流/私有日志、非法行动和结算测试。
- server：真实 HTTP 完成整局；Cookie、刷新恢复、串房隔离、过期 revision、版本校验、恶意来源、容量和超时检查。
- web：类型检查、PWA 静态测试、生产构建；Playwright 点击完成对局与重新开局，390px 手机布局、断网恢复、生产外壳缓存和离线重载。
- 浏览器测试为本地真实集成验收；各仓 CI 执行该仓单元/构建检查。当前 CI 不自动跨仓启动浏览器验收。

复现浏览器测试：先按上文启动生产预览，再在 web 目录运行：

```bash
pnpm exec playwright install chromium
pnpm test:e2e
```

已有 Chrome 的 Linux 可直接用 `CHROME_PATH=/usr/bin/google-chrome-stable pnpm test:e2e`。
可用 `DEMO_URL` 指向其他本机预览地址。截图和失败轨迹在 web 的 `test-results/`，已忽略，不提交生成内容。

## 当前限制

不是玩家间联机房间，无账号/匹配/存盘/公网部署。会话只在内存中保存，服务重启或闲置两小时会失效。
PWA 只缓存公共外壳；游戏必须连接服务端，离线不会继续裁决回合。
头像和场景为原创 SVG 占位美术，无原作图片。通用规则重建任务仍独立保留。
