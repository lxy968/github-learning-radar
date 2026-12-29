# 学习雷达验收记录

在 Linux、Node.js 24.24、Next.js 16.2.10 和 Chromium 143 下验证。使用本地 JSON 存储与 showcase 数据，不配置 GitHub Token、模型密钥或外部数据库。

- TypeScript 检查、完整 verify 脚本、Next.js 生产构建、standalone 文件准备与 HTTP 回归均通过。HTTP 回归覆盖匿名会话隔离和继续学习入口。
- 本机限制 tsx 的 IPC 管道。运行 verify 与 HTTP 回归时使用 Node 的 `--import tsx` 加载同一份 TypeScript 脚本，发布回归的启动器仅在临时副本做此替换。标准项目脚本保留原样。
- 320、390、768、1440 像素四个视口的首页没有横向溢出，首个学习按钮都完整露出。320 和 768 另测了展开导览。
- 390 和 1440 实测首次打开、收藏接口返回 503 时撤回选中态、重试成功、选择 7 天方案、完成第一步、从收藏及首页找回 1/14 进度、再次打开 7 天方案、核对缩进并复制代码、展开已完成步骤、刷新恢复。浏览器未报告页面脚本错误。

常规本地验证运行 `pnpm typecheck`、`pnpm verify`、`pnpm build` 和 `pnpm regression:release`。浏览器复测可在安装 Python Playwright 和 Chromium 后从项目根目录执行 `python scripts/browser-check.py`，也可用环境变量 CHROMIUM_PATH 指定已安装的浏览器。脚本在本地 35718 端口启动独立服务，使用临时数据，并更新 docs/images 下的验收截图。

本次未连接 PostgreSQL、线上站点、GitHub 抓取服务或付费模型。未验证实体手机、其他浏览器、生产部署和线上数据库查询。
