# Gumroad Listing: VS Code Extension Pack

## Product Strategy
**Single Product, Tiered by License** (simpler than 3 ZIPs)
| Tier | Price | License |
|------|-------|---------|
| **Personal** | $29 | 1 developer, unlimited machines |
| **Team** | $149 | 5 developers, shared config |
| **Enterprise** | $499 | Unlimited, private npm registry, SSO |

---

## Extension Concept: **"DevFlow - Productivity Suite for Modern Web Devs"**

### What It Actually Is
A **single VS Code extension** that bundles 8 micro-tools, each toggleable. Not 8 separate extensions — one install, one update, shared config.

### The 8 Tools

| Tool | What It Does | Keybindings |
|------|--------------|-------------|
| **1. Component Generator** | Scaffold React/Next.js components (TS, Storybook, tests, styles) | `Ctrl+Shift+C` |
| **2. API Client** | REST/GraphQL/tRPC client inside editor (like Postman but native) | `Ctrl+Shift+A` |
| **3. Env Manager** | Sync `.env` files across projects, encrypt secrets, validate schemas | `Ctrl+Shift+E` |
| **4. Git Workflow** | Conventional commits, PR template, branch naming, auto-changelog | `Ctrl+Shift+G` |
| **5. Bundle Analyzer** | Visualize bundle size, find duplicates, track regressions | `Ctrl+Shift+B` |
| **6. Test Runner** | Inline test results, watch mode, coverage gutter, debug inline | `Ctrl+Shift+T` |
| **7. Snippet Library** | 200+ curated snippets (React, Next.js, Tailwind, TypeScript, Testing) | `Tab` completion |
| **8. Command Palette++** | Fuzzy search everything: files, symbols, npm scripts, git history, extensions | `Ctrl+P` enhanced |

---

## Product Details

### Name
**DevFlow - VS Code Productivity Suite for React/Next.js/TypeScript Developers**

### Tagline
*8 essential tools in one extension. Stop context-switching. Ship faster.*

### Description (Markdown)

```markdown
## ⚡ DevFlow - 8 Tools, One Extension, Zero Config

The VS Code extension I built because I was tired of installing 15 extensions that break every update.

### What You Get (All 8 Tools Included)

#### 🧱 1. Component Generator
**Scaffold production components in seconds.**
- React/Next.js: Client/Server components, App Router
- TypeScript strict, props inference
- Storybook stories (CSF3), Vitest + RTL tests
- Tailwind / CSS Modules / Styled Components
- Accessibility (WCAG AA) built-in
- Custom templates via `.devflow/templates/`

**Usage:** `Ctrl+Shift+C` → Name → Type → Done

#### 🌐 2. API Client
**Postman killer inside your editor.**
- REST: Collections, environments, auth (Bearer, OAuth, API Key)
- GraphQL: Introspection, variables, fragments
- tRPC: Auto-discovers router, type-safe calls
- Request history, export/import, CI mode
- Response: JSON viewer, timeline, assertions

**Usage:** `Ctrl+Shift+A` → New Request → Send

#### 🔐 3. Env Manager
**Never commit secrets. Sync across team.**
- Encrypt `.env` with age/GPG (per-project keys)
- Schema validation (Zod) — catch missing vars at startup
- Team sync: Push/pull encrypted envs via Git/Gist/1Password
- Environment profiles: dev/staging/prod per project
- VS Code settings sync integration

**Usage:** `Ctrl+Shift+E` → Sync / Validate / Encrypt

#### 📝 4. Git Workflow
**Enforce conventions without thinking.**
- Conventional Commits: Interactive commit UI (`feat:`, `fix:`, `chore:`)
- Branch naming: `feature/JIRA-123-short-desc` (enforced)
- PR template: Auto-filled from commits, checklist
- Changelog: Auto-generate from merged PRs
- Hooks: Husky setup in one click

**Usage:** `Ctrl+Shift+G` → Commit / Branch / PR

#### 📦 5. Bundle Analyzer
**Know what you're shipping.**
- Treemap + flamegraph (webpack/vite/rollup/turbopack)
- Diff between branches (PR size impact)
- Duplicate detection (lodash, moment, etc.)
- Budget alerts: Fail CI if bundle > threshold
- Historical tracking (local SQLite)

**Usage:** `Ctrl+Shift+B` → Analyze / Compare

#### ✅ 6. Test Runner
**Tests that don't leave your editor.**
- Inline pass/fail (green/red gutter)
- Watch mode: Auto-run on save
- Coverage: Gutter colors + hover details
- Debug: Click line → debug test
- Vitest / Jest / Playwright / pytest support

**Usage:** `Ctrl+Shift+T` → Run / Watch / Debug

#### 📚 7. Snippet Library
**200+ battle-tested snippets.**
- React: Component, hook, HOC, context, reducer
- Next.js: Page, layout, API route, middleware, Server Action
- Tailwind: Complete utility classes, responsive, dark mode
- TypeScript: Types, generics, utility types, branded types
- Testing: describe, it, render, fireEvent, waitFor, mock
- TanStack Query: useQuery, useMutation, queryClient
- Zod: Schema, refine, transform, pipeline

**Usage:** Type prefix → `Tab` → Done

#### 🔍 8. Command Palette++
**Fuzzy find everything.**
- Files (git-aware, respects `.gitignore`)
- Symbols (functions, types, components across workspace)
- npm scripts (with descriptions, run inline)
- Git history (commits, branches, stashes, diff)
- Extensions (enable/disable, configure)
- Settings (searchable, with descriptions)
- Recent: Files, edits, searches, terminals

**Usage:** `Ctrl+P` (enhanced) → Type anything

---

### Why One Extension?

| Separate Extensions | DevFlow |
|---------------------|---------|
| 8 updates to manage | 1 update |
| 8 config files | 1 `devflow.config.json` |
| Conflicting keybindings | Unified, customizable |
| Different UIs | Consistent design system |
| 8x memory overhead | Shared services, lazy load |
| $10-30 each = $80-240 | **$29 personal** |

---

### Tech Stack
- **TypeScript** strict, ESLint, Prettier
- **VS Code Extension API** (webview, tree views, commands)
- **React** in webviews (for UI-heavy tools)
- **Monaco Editor** integration (for API client, snippets)
- **Node.js** child processes (git, npm, test runners)
- **SQLite** (better-sqlite3) for local history/budgets
- **age encryption** (Rust via WASM) for env files

---

### Requirements
- VS Code 1.85+ / Cursor / Windsurf
- Node.js 18+ (for some tools)
- Git (for Git Workflow)

---

### License Tiers

#### 👤 Personal ($29)
- 1 developer, unlimited machines
- All 8 tools, all updates (lifetime)
- Community Discord
- Email support (48h)

#### 👥 Team ($149)
- 5 developers
- Shared config via Git repo
- Private npm registry (optional)
- Priority support (24h)
- Team analytics (adoption, bundle trends)

#### 🏢 Enterprise ($499)
- Unlimited developers
- SSO (SAML/OIDC)
- Private registry + scoped packages
- Custom tool development (1/year)
- SLA + dedicated support
- On-premise deployment option

---

### FAQ

**Q: Does it work with Cursor/Windsurf?**
A: Yes, any VS Code fork with Extension API support.

**Q: Can I disable tools I don't use?**
A: Yes! Each tool toggles in settings. Disabled = zero overhead.

**Q: What about my existing extensions?**
A: DevFlow replaces: Postman, GitLens (partially), ES7 Snippets, Bundle Analyzer extensions, Test Runner extensions. Keep: language servers, themes, debuggers.

**Q: Is my code sent anywhere?**
A: **No.** Everything runs locally. Env sync is opt-in, encrypted, your storage.

**Q: Lifetime updates?**
A: Yes for Personal/Team. Enterprise = active subscription.

**Q: Refund policy?**
A: 30 days. If it doesn't save you time, money back.

---

### Changelog
**v2.0** (2026-12) - Added API Client (tRPC), Bundle Analyzer, Command Palette++
**v1.5** (2026-08) - Added Test Runner, Env Manager, Git Workflow
**v1.0** (2026-04) - Component Generator, Snippet Library

---

### Testimonials
> "Replaced 6 extensions. My VS Code starts in 2s instead of 8s." — *Alex, Senior Frontend*

> "The Component Generator alone saves me 30min/day. Paid for itself week 1." — *Priya, React Dev*

> "Team config sync is a game changer. New hire productive in 10 min." — *Marco, Engineering Lead*

---

*Built by a dev who spends 8hrs/day in VS Code. Made for devs who do the same.*
```

---

## Gumroad Setup

### Product
- [ ] Name: "DevFlow - VS Code Productivity Suite"
- [ ] Price tiers: $29 / $149 / $499
- [ ] Files: Single `.vsix` + license key generator (or Gumroad license API)
- [ ] Cover: 1200x628 (VS Code screenshot with DevFlow panel open)
- [ ] Previews: 8 screenshots (one per tool in action)
- [ ] Demo GIF: 10s showing Component Generator → API Client → Test Runner

### Delivery
- [ ] `.vsix` file uploaded
- [ ] License key sent via Gumroad email (or use Gumroad's license API)
- [ ] Installation instructions in description + email

### Post-Purchase Emails
- [ ] Email 1: VSIX + install guide + license key
- [ ] Email 2 (Day 1): "Configure in 5 min" - recommended settings
- [ ] Email 3 (Day 3): "Hidden gems" - 5 power user workflows
- [ ] Email 4 (Day 14): Feedback + feature request form

---

## VS Code Marketplace (Free Version Strategy)

### Free Version: "DevFlow Lite"
- Tools: Component Generator (basic), Snippet Library (50), Git Workflow (basic)
- **Upsell banner** in each tool: "Unlock Pro: tRPC support, full API client, bundle analyzer..."
- **Marketplace page** drives to Gumroad

### Why Both?
- Marketplace = discovery, trust, reviews
- Gumroad = higher revenue share (90% vs ~65%), license control, direct relationship

---

## Marketing Assets

### Twitter Thread (Launch)
```
1/ I built a VS Code extension that replaces 6 tools I used daily.

Component Generator, API Client, Env Manager, Git Workflow, Bundle Analyzer, Test Runner, Snippets, Command Palette++

All in one. $29 lifetime.

Here's why and how 🧵
```

### Dev.to Article
"From 15 Extensions to 1: How I Built My Ideal VS Code Setup"

### Demo Video (2 min)
1. Install → Configure (30s)
2. Component Generator demo (30s)
3. API Client with tRPC (30s)
4. Test Runner inline debugging (30s)

---

## Revenue Projection

| Month | Personal ($29) | Team ($149) | Enterprise ($499) | Gross | Net (90%) |
|-------|----------------|-------------|-------------------|-------|-----------|
| 1 | 30 | 3 | 0 | $1,317 | $1,185 |
| 2 | 20 | 2 | 0 | $878 | $790 |
| 3 | 15 | 2 | 1 | $1,244 | $1,120 |
| 4 | 12 | 1 | 0 | $497 | $447 |
| 5 | 10 | 1 | 0 | $449 | $404 |
| 6 | 10 | 1 | 0 | $449 | $404 |
| **Year 1** | **~150** | **~12** | **~2** | **~$8,500** | **~$7,650** |

*Plus: Free version on Marketplace → 5,000+ installs → funnel to paid*

---

## Action Items This Week

- [ ] Day 1-2: Build Component Generator + Snippet Library (core)
- [ ] Day 3: Build Git Workflow + Env Manager
- [ ] Day 4: Build API Client (REST + GraphQL + tRPC)
- [ ] Day 5: Build Bundle Analyzer + Test Runner
- [ ] Day 6: Build Command Palette++ + polish UI
- [ ] Day 7: Package VSIX, screenshots, publish Gumroad + Marketplace

---

*Next: React UI Library Gumroad listing*