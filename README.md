# office-isso-fun

`office-isso-fun` 是一个面向普通办公、学习与轻内容处理场景的在线工具项目。

项目目标不是做“开发者工具大全”，而是做一个更适合 SEO 拉新和广告变现的泛办公工具站。首版优先覆盖文本整理、常见办公处理和低门槛高频需求，强调：

- 纯前端、本地处理
- 无需登录
- 无需上传到服务器
- 面向普通用户而非技术用户

当前仓库已迁移为 Astro 静态站点，首版页面与首批文本工具已经落地，采用：

- Astro 静态路由与统一布局
- 纯前端、本地处理的文本工具逻辑
- 可复用的工具元数据与工具页模板
- 面向 SEO 扩展的页面结构

设计文档：

- [完整项目设计](./docs/specs/2026-04-15-office-isso-fun-design.md)
- [Astro 重构计划](./docs/superpowers/plans/2026-04-17-office-astro-migration.md)

当前页面范围：

1. 首页 `/`
2. 工具列表页 `/tools/`
3. About `/about/`
4. Privacy Policy `/privacy-policy/`
5. 当前 16 个基础文本工具页

开发命令：

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run test`
- `npm run lint`

建议后续开发顺序：

1. 接入基础 SEO 辅助模块和结构化数据增强
2. 增加广告位组件与埋点占位
3. 扩展 P1/P2 工具并复用当前工具模板
4. 以搜索表现和广告数据驱动后续扩展
