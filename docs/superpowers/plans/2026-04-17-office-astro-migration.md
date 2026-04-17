# Office Isso Fun Astro Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the current static prototype as a clean Astro site with unified layouts, reusable tool pages, improved UI, and preserved text-tool behavior.

**Architecture:** Replace the custom static HTML structure with an Astro project organized around layouts, shared components, and tool metadata. Keep all text processing in browser-side modules, generate tool pages from shared data, and refresh the visual system using the reference direction from `isso-fun` without copying its product structure.

**Tech Stack:** Astro, TypeScript, browser-side JavaScript modules, Node test runner

---

### Task 1: Lock Existing Tool Behavior

**Files:**
- Modify: `tests/text-tools.test.js`
- Verify: `src/lib/text-tools.js`

- [ ] Add or adjust focused tests for word count, character count, case conversion, blank-line cleanup, duplicate-line cleanup, sorting, and reverse text.
- [ ] Run `npm test` and confirm the suite fails only when expectations exceed current implementation.
- [ ] Make the smallest code changes needed to restore green tests if behavior is unintentionally changed during migration.

### Task 2: Establish Astro App Skeleton

**Files:**
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Modify: `package.json`
- Create: `src/env.d.ts`

- [ ] Add Astro dependencies and standard scripts for `dev`, `build`, and `preview`.
- [ ] Configure Astro site metadata, output mode, and path aliases.
- [ ] Remove reliance on the custom static build and dev scripts from active npm scripts.

### Task 3: Build Shared Site Foundation

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/Header.astro`
- Create: `src/components/Footer.astro`
- Create: `src/components/SeoJsonLd.astro`
- Create: `src/styles/global.css`

- [ ] Create the reusable document shell, metadata handling, header, footer, and a refreshed visual system inspired by the reference project.
- [ ] Keep the interaction model lightweight and browser-first; no client framework.
- [ ] Ensure the visual system works on desktop and mobile.

### Task 4: Model Tool Metadata And Shared UI

**Files:**
- Create: `src/data/tools.ts`
- Create: `src/lib/site.ts`
- Create: `src/components/ToolCard.astro`
- Create: `src/components/ToolWorkspace.astro`
- Create: `src/components/RelatedTools.astro`
- Create: `src/components/FaqSection.astro`

- [ ] Move tool definitions into a single typed data source.
- [ ] Define shared helpers for navigation, grouped tool lists, and default SEO values.
- [ ] Build reusable components for cards, workspace layout, FAQs, and related-tool links.

### Task 5: Migrate Core Pages

**Files:**
- Create: `src/pages/index.astro`
- Create: `src/pages/tools/index.astro`
- Create: `src/pages/about.astro`
- Create: `src/pages/privacy-policy.astro`

- [ ] Rebuild the homepage, tool directory, about, and privacy pages on top of the shared layout and components.
- [ ] Improve visual hierarchy and copy presentation while keeping the product positioning intact.

### Task 6: Migrate All Existing Tool Pages

**Files:**
- Create: `src/pages/[tool-slug].astro`
- Create: `src/components/tool/ToolActions.astro`
- Create: `src/components/tool/ToolStats.astro`
- Create: `src/scripts/tool-page.js`
- Modify: `src/lib/text-tools.js`

- [ ] Generate all current tool pages from metadata and a shared route template.
- [ ] Preserve browser-side processing and copy/clear interactions.
- [ ] Keep tool-specific controls minimal and driven by metadata where possible.

### Task 7: Public Assets And Cleanup

**Files:**
- Create: `public/robots.txt`
- Move or recreate: required static assets under `public/`
- Remove usage of: `assets/`, root static tool directories, legacy HTML entry files, legacy build scripts

- [ ] Keep only the files needed by the Astro app.
- [ ] Eliminate the previous duplicated page directories and static entry files from active use.

### Task 8: Final Verification

**Files:**
- Verify: whole repo

- [ ] Run `npm test`.
- [ ] Run `npm run build`.
- [ ] Inspect the generated `dist/` output shape and confirm all current routes are emitted.
- [ ] Summarize any remaining gaps, especially around analytics or ad-slot placeholders not yet implemented.
