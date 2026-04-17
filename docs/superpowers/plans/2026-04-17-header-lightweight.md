# Header Lightweight Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将站点头部从偏厚的胶囊式导航调整为更薄、更轻的文字导航，同时保持现有品牌、路由和信息架构不变。

**Architecture:** 只修改头部组件样式和全局头部/导航 CSS，不调整导航数据来源或页面结构。实现集中在 `src/styles/global.css`，`src/components/Header.astro` 仅在确有必要时做最小标记调整，以降低回归风险。

**Tech Stack:** Astro、CSS、Node 测试脚本、Astro build

---

## File Structure

- `src/components/Header.astro`
  - 头部 DOM 结构与当前激活态 class 入口；优先保持不变，只在需要增强可访问性或激活态标记时最小修改。
- `src/styles/global.css`
  - 头部容器、品牌、导航链接、激活态、悬停态、移动端样式的唯一实现位置。
- `tests/build-output.test.js`
  - 保持构建回归测试，当前任务不新增 JS 行为，通常无需修改。

### Task 1: Baseline Verification

**Files:**
- Modify: None
- Test: `npm run lint`, `npm run build`

- [ ] **Step 1: 运行当前静态校验和构建，确认改样式前基线正常**

Run: `npm run lint && npm run build`

Expected:
- `npm run lint` 成功退出
- `npm run build` 成功退出并生成 Astro 路由

- [ ] **Step 2: 记录当前头部相关样式入口，避免误改其他区域**

Inspect:

```css
.site-header
.site-header__inner
.brand
.site-nav
.site-nav__link
.site-nav__link.is-active
```

Expected:
- 仅以上选择器需要调整
- Hero、footer、tool workspace 相关选择器不在本次范围内

- [ ] **Step 3: Commit**

```bash
git status
```

Expected:
- 仅看到计划文件等非实现改动，暂不提交实现代码

### Task 2: Implement Lightweight Header Styling

**Files:**
- Modify: `src/styles/global.css`
- Modify: `src/components/Header.astro`（仅当需要补充语义或 class 时）
- Test: `npm run build`

- [ ] **Step 1: 先写出目标样式改动清单**

Apply these CSS changes in `src/styles/global.css`:

```css
.site-header {
  backdrop-filter: blur(10px);
  background: rgba(248, 251, 255, 0.72);
  border-bottom: 1px solid rgba(25, 53, 117, 0.06);
}

.site-header__inner {
  padding: 12px 0;
  gap: 16px;
}

.brand {
  gap: 3px;
  font-size: 1rem;
}

.site-nav {
  gap: 22px;
}

.site-nav__link {
  position: relative;
  padding: 4px 0;
  border-radius: 0;
  color: var(--muted);
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.2;
  transition: color 180ms ease;
}

.site-nav__link:hover {
  color: var(--brand-strong);
  background: transparent;
}

.site-nav__link.is-active {
  color: var(--brand-strong);
  background: transparent;
}

.site-nav__link.is-active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -8px;
  height: 2px;
  border-radius: 999px;
  background: currentColor;
}
```

Expected:
- 样式方向与 spec 的 `B. 文字导航` 一致
- 激活态不再依赖背景胶囊

- [ ] **Step 2: 调整移动端头部密度，避免细下划线方案在窄屏上显得拥挤**

Update the existing mobile rules in `src/styles/global.css` to this effect:

```css
@media (max-width: 720px) {
  .site-header__inner {
    padding: 10px 0;
    gap: 12px;
  }

  .site-nav {
    gap: 16px;
  }

  .site-nav__link {
    padding: 3px 0;
    font-size: 0.9rem;
  }

  .site-nav__link.is-active::after {
    bottom: -6px;
  }
}
```

Expected:
- 移动端导航仍能单行或自然换行
- 顶部高度明显下降

- [ ] **Step 3: 如果 `Header.astro` 不需要结构改动，则保持 DOM 不变**

Verify `src/components/Header.astro` remains equivalent to:

```astro
<header class="site-header">
  <div class="shell site-header__inner">
    <a class="brand" href="/">
      <span class="brand__word">office</span>
      <span class="brand__dot">.isso.fun</span>
    </a>
    <nav class="site-nav" aria-label="Primary">
      {
        siteMeta.nav.map((item) => (
          <a class:list={["site-nav__link", currentPath === item.href && "is-active"]} href={item.href}>
            {item.label}
          </a>
        ))
      }
    </nav>
  </div>
</header>
```

Expected:
- 不新增菜单逻辑
- 激活态仍然由现有 `is-active` class 控制

- [ ] **Step 4: 构建验证样式改动未破坏站点**

Run: `npm run build`

Expected:
- 构建成功
- 未出现 Astro 模板错误或 CSS 解析错误

- [ ] **Step 5: Commit**

```bash
git add src/styles/global.css src/components/Header.astro
git commit -m "refactor: lighten site header navigation"
```

### Task 3: Verify Visual Behavior

**Files:**
- Modify: None unless bug found during verification
- Test: `npm run lint`, `npm run build`, browser verification at local preview URL

- [ ] **Step 1: 运行完整校验**

Run: `npm run lint && npm run build`

Expected:
- lint 成功
- build 成功

- [ ] **Step 2: 在浏览器中检查 3 个页面的头部状态**

Check:
- `/`
- `/tools/`
- 任一工具详情页，例如 `/word-counter/`

Verify:
- 头部高度比改动前更薄
- 激活页只有文字强调和细下划线
- hover 不再出现胶囊背景
- sticky 状态下仍然清晰可读

- [ ] **Step 3: 在窄屏宽度下检查移动端头部**

Verify:
- 品牌与导航不会互相挤压到不可用
- 导航链接仍可点击
- 当前页下划线不会与下一行内容撞在一起

- [ ] **Step 4: 若验证无问题，记录结果并提交**

```bash
git status
```

Expected:
- 工作区干净，或仅包含本任务相关改动
