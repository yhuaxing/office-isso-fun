# Repository Guidelines

## Project Structure & Module Organization

当前仓库以产品设计为主。根目录的 [README.md](/Users/yanhuaxing/workspace/self/office-isso-fun/README.md) 说明项目目标；详细方案放在 `docs/specs/`，现有主文档为 `docs/specs/2026-04-15-office-isso-fun-design.md`。提交新功能时，优先保持以下结构：`src/` 放页面与工具实现，`components/` 放可复用 UI，`public/` 放静态资源，`tests/` 放自动化测试。默认采用纯前端、本地处理架构，避免把原型、脚本和正式代码混在根目录。

## Build, Test, and Development Commands

当前仓库尚未引入 `package.json`，没有固定构建命令。贡献时请先补齐脚本，再在 PR 中同步更新本文件。推荐最低脚本集合如下：

- `npm install`：安装依赖。
- `npm run dev`：启动本地开发环境。
- `npm run build`：生成生产构建，产物通常在 `dist/`。
- `npm run test`：运行自动化测试。
- `npm run lint`：执行静态检查与格式校验。

如果新增 Astro 或 Vite 配置，请保持命令名一致，避免自定义难以理解的别名。

## Coding Style & Naming Conventions

默认使用 2 空格缩进。文件名采用 kebab-case，例如 `word-counter.ts`；组件名使用 PascalCase；工具函数使用 camelCase。页面路由、工具页 slug、SEO 文案键名应保持一致，例如 `/remove-blank-lines`。提交前运行格式化和 lint；如果引入 Prettier 或 ESLint，请使用仓库脚本统一执行，不要依赖个人编辑器设置。

## Testing Guidelines

当前尚无测试框架；新增交互代码时，应同时引入测试。建议单元测试文件命名为 `*.test.ts` 或 `*.test.tsx`，放在 `tests/` 或模块同级。优先覆盖文本处理核心逻辑、边界输入和 URL 路由行为。PR 至少说明已执行的验证命令；如暂无自动化测试，需列出手工验证步骤。

## Commit & Pull Request Guidelines

现有提交采用简短前缀风格，例如 `docs: add office-isso-fun project design`。继续使用 `<type>: <summary>`，常见 `type` 包括 `docs`、`feat`、`fix`、`refactor`。PR 需要说明变更目的、影响范围、验证方式；涉及页面或交互时，附截图或录屏；如果修改了产品方向，请同步更新 `README.md` 或 `docs/specs/`。

## Security & Configuration Tips

本项目定位为纯前端、本地处理、无需上传文本内容。实现工具时，不要默认把用户输入发送到服务端，也不要提交真实密钥、埋点凭据或广告配置。遇到大文本处理、复杂 diff、批量解析等重计算场景时，可以评估引入 WASM，但前提是已有明确性能瓶颈，并在 PR 中说明收益、体积成本与降级方案。新增环境变量时，提供 `.env.example`，并在文档中注明用途。
