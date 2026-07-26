# Project Atlas Development Guide

## Daily Workflow

### 每天开始

1. 打开 VS Code。
2. 打开 `PROJECT-ATLAS`。
3. 打开 Terminal。
4. 启动开发服务器：

```bash
pnpm dev
```

5. 在浏览器打开 `http://localhost:3000`。
6. 开始写代码。

### 结束开发

- 在 Terminal 按 `Ctrl + C` 停止开发服务器。
- 或者直接关闭 VS Code。

## Design Philosophy

Project Atlas should feel like an interactive historical atlas, not a static article.
Every feature should make history easier to explore through maps, timelines, regions,
countries, people, and events.

Core principles:

- **Data first:** historical content should live in typed data files whenever possible,
  so components can render the same structure across years and regions.
- **Reusable views:** pages should be composed from small components that can be reused
  for other years, countries, and map layers.
- **Progressive detail:** start with summaries, then let users drill into powers,
  people, events, maps, timelines, culture, economy, religion, and technology.
- **Clear interaction:** selected regions, countries, years, and entities should have
  obvious visual states.
- **Stable structure:** avoid changes that make existing URLs, IDs, or data references
  unreliable.
- **Readable code:** prefer simple React and TypeScript patterns that are easy to learn,
  explain, and extend.

## Stable ID Rules

Stable IDs are used to connect data, UI state, maps, timelines, URLs, and future saved
references. Treat them as permanent once introduced.

Rules:

- Use lowercase `kebab-case` or simple lowercase slugs for IDs.
  - Good: `western-europe`, `ottoman-empire`, `christopher-columbus`.
  - Avoid: `Western Europe`, `OttomanEmpire`, `person_001`.
- Do not rename an ID just to improve wording. Change the display label instead.
- Do not reuse an old ID for a different historical entity.
- Keep IDs human-readable and historically meaningful.
- Use the same ID across related files when referring to the same region, country,
  person, event, or map feature.
- Prefer explicit IDs in data objects instead of relying on array index order.
- If an ID must be replaced, leave a migration note in the relevant documentation or
  data comment explaining the old ID and new ID.

## Component Rules

Components should stay small, focused, and data-driven.

Rules:

- Components should receive data through props instead of importing year-specific data
  directly, unless the component is itself a page-level loader.
- Keep UI state close to the component that owns the interaction.
- Use TypeScript types for component props.
- Do not duplicate the same rendering logic across year pages; extract reusable
  components when a pattern appears more than once.
- Prefer descriptive component names such as `WorldMap`, `RegionViewer`,
  `TimelinePanel`, or `CountryDetails`.
- Keep historical data separate from presentation logic.
- Avoid hard-coded labels inside reusable components when the label should come from
  data.
- Use React `map()` with stable keys based on IDs or stable names, not array indexes
  when durable identifiers exist.
- Keep styling readable and local to the component unless a style is shared globally.
- Do not add unnecessary client components. Use `"use client"` only when React state, browser APIs, or event handlers are needed.

## Codex Development Rules

When Codex helps develop Project Atlas, it should optimize for safe, minimal,
reviewable changes.

Rules:

- Follow the user request exactly before making broader improvements.
- Do not modify application code when the task is documentation-only.
- Keep existing content unless explicitly asked to remove or rewrite it.
- Read the relevant files before editing them.
- Make the smallest change that fully satisfies the request.
- Preserve the project's current learning-friendly style and explanatory comments.
- Do not introduce new dependencies unless the task clearly requires them.
- Do not wrap imports in `try`/`catch` blocks.
- Prefer typed data and typed props over loose JavaScript objects.
- After edits, run the most relevant lightweight checks available for the files changed.
- Before finishing, verify `git diff` and confirm that only intended files changed.
- Commit completed changes on the current branch.

## Definition of Done

A change is done when all of the following are true:

- The requested behavior or documentation update is complete.
- Existing content that should remain has been preserved.
- The change is limited to the requested scope.
- TypeScript types are updated when data shapes or component props change.
- Stable IDs are added or preserved where data needs durable references.
- UI changes have clear selected, hover, loading, and empty states when applicable.
- The page still runs without obvious runtime errors.
- Relevant checks have been run, or any skipped checks are clearly explained.
- The final diff has been reviewed for accidental edits.
- The work is committed with a clear commit message.

## Current Data Structure Direction

The project is moving from plain text content toward structured historical data.

Earlier structure:

```ts
world: {
  europe: "...",
  asia: "...",
}
```

Preferred direction:

```ts
world: {
  europe: {
    summary: "...",
    powers: [],
    people: [],
    events: [],
  },
}
```

This structure prepares Atlas for future expansion:

- economy
- religion
- culture
- map
- population
- technology
- timeline

## Existing Interaction Pattern

The 1492 page introduced the first important interaction model:

```tsx
const [selectedRegion, setSelectedRegion] = useState("europe");
```

Interaction flow:

```text
WorldMap
↓
onSelect()
↓
selectedRegion
↓
Region Details update automatically
```

This pattern should be reused for future atlas interactions when a user selects a
region, country, year, event, or other entity.

## Common Development Commands

Start the local development server:

```bash
pnpm dev
```

Stop the local development server:

```text
Ctrl + C
```
