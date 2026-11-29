# Graph Report - anim  (2026-11-29)

## Corpus Check
- 101 files · ~321,200 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: .css 5, .avif 5, (none) 4)

## Summary
- 952 nodes · 2069 edges · 44 communities (42 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 40 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e994b40d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- components.json
- modern-screenshot.umd.js
- image-distortion/components/Model.jsx
- posts.ts
- live-accept.mjs
- live-browser.js
- desktop-container.tsx
- handleClick
- design-parser.mjs
- live-server.mjs
- resumeSession
- package.json
- impeccable-paths.mjs
- dependencies
- live-session-store.mjs
- barPaletteForTheme
- compilerOptions
- updateBarContent
- createLiveBrowserSessionState
- live-inject.mjs
- refreshParamsPanel
- renderAllPins
- sync-agents-skills.mjs
- critique-storage.mjs
- pull-hig.mjs
- graveyard-view.tsx
- dock.tsx
- readLiveServerInfo
- cleanup-deprecated.mjs
- sendEvent
- eslint.config.mjs
- [slug]/page.tsx
- image-distortion/app/page.js
- scripts
- image-distortion/app/layout.js
- postcss.config.mjs
- window-context.tsx
- button.tsx
- next
- hello.tsx
- live-poll.mjs
- react
- visitors/page.tsx
- layout.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 43 edges
2. `resumeSession()` - 18 edges
3. `handleClick()` - 18 edges
4. `handleKeyDown()` - 18 edges
5. `next` - 17 edges
6. `updateBarContent()` - 16 edges
7. `createLiveBrowserSessionState()` - 16 edges
8. `compilerOptions` - 16 edges
9. `renderDesignVisual()` - 15 edges
10. `handleGo()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `DockItemProps` --references--> `WindowId`  [EXTRACTED]
  components/os/dock.tsx → lib/os/types.ts
- `Dock()` --calls--> `useWindowManager()`  [EXTRACTED]
  components/os/dock.tsx → lib/os/window-context.tsx
- `WindowFrameProps` --references--> `WindowId`  [EXTRACTED]
  components/os/window-frame.tsx → lib/os/types.ts
- `TitleBarProps` --references--> `WindowId`  [EXTRACTED]
  components/os/window-frame.tsx → lib/os/types.ts
- `DesktopIconProps` --references--> `WindowId`  [EXTRACTED]
  components/os/desktop-icon.tsx → lib/os/types.ts

## Import Cycles
- None detected.

## Communities (44 total, 2 thin omitted)

### Community 0 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 1 - "modern-screenshot.umd.js"
Cohesion: 0.09
Nodes (53): ae(), be(), bt(), Ce(), Ct(), de(), dt(), _e() (+45 more)

### Community 2 - "image-distortion/components/Model.jsx"
Cohesion: 0.07
Nodes (28): RippleShader, RippleShaderComponent(), RippleShaderProps, Model(), setNewWave(), trackMousePos(), ModelProps, fragmentShader (+20 more)

### Community 3 - "posts.ts"
Cohesion: 0.15
Nodes (18): BlogIndex(), metadata, generateStaticParams(), DesktopContainerProps, JournalViewProps, formatDate(), PostList(), getAllPosts() (+10 more)

### Community 4 - "live-accept.mjs"
Cohesion: 0.10
Nodes (38): hasGeneratedHeader(), HEADER_MARKERS, isGeneratedFile(), isGitIgnored(), acceptCli(), argVal(), deindentContent(), detectCommentSyntax() (+30 more)

### Community 5 - "live-browser.js"
Cohesion: 0.11
Nodes (36): buildCollapsible(), buildColorModels(), buildListHtml(), buildRadiiModels(), buildTypographyModels(), copyToClipboard(), cssSafe(), escapeHtml() (+28 more)

### Community 6 - "desktop-container.tsx"
Cohesion: 0.19
Nodes (12): Home(), DesktopContainer(), AboutView(), GraveyardView(), JournalView(), ProjectPreviewView(), ProjectPreviewViewProps, CommandOutput (+4 more)

### Community 7 - "handleClick"
Cohesion: 0.13
Nodes (35): cleanup(), clearAnnotations(), clearScrollY(), clearSession(), closeTunePopover(), connectSSE(), desc(), scheduleAcceptCleanup() (+27 more)

### Community 8 - "design-parser.mjs"
Cohesion: 0.16
Nodes (31): buildColor(), CANONICAL_SECTIONS, collectBullets(), collectColorValues(), collectParagraphs(), detectFormat(), extractColors(), extractComponents() (+23 more)

### Community 9 - "live-server.mjs"
Cohesion: 0.10
Nodes (26): acknowledgePendingEvent(), annotRoot, args, broadcast(), CONTEXT_DIR, createRequestHandler(), { detectScript, sessionPath, livePath }, __dirname (+18 more)

### Community 10 - "resumeSession"
Cohesion: 0.14
Nodes (23): checkpointPayload(), clearHandled(), compileShader(), cycleVariant(), extractContext(), handleGo(), hideShaderOverlay(), id8() (+15 more)

### Community 11 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, eslint@^9, eslint-config-next@15.1.5, postcss@^8, shadcn@^4.23.0, tailwindcss@^3.4.1, @types/node@^20, @types/react@^19 (+14 more)

### Community 12 - "impeccable-paths.mjs"
Cohesion: 0.16
Nodes (19): CRITIQUE_DIR, firstExisting(), getDesignSidecarCandidates(), getDesignSidecarPath(), getImpeccableDir(), getLegacyLiveConfigPath(), getLegacyLiveServerPath(), getLiveAnnotationsDir() (+11 more)

### Community 13 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, framer-motion@^12.42.2, geist@^1.3.1, gray-matter@^4.0.3, lucide-react@^1.80.0, next@15.1.5, react@^19.0.0, @react-three/drei@^10.7.7 (+12 more)

### Community 14 - "live-session-store.mjs"
Cohesion: 0.18
Nodes (15): getLegacyLiveSessionsDir(), parseArgs(), resumeCli(), applyEvent(), baseSnapshot(), COMPLETED_PHASES, createLiveSessionStore(), getReadableJournalPath() (+7 more)

### Community 15 - "barPaletteForTheme"
Cohesion: 0.18
Nodes (17): barPaletteForTheme(), buildDesignHeader(), defangOutsideHandlers(), designPanelCss(), detectPageTheme(), fetchDesignSystem(), initActionPicker(), initBar() (+9 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "updateBarContent"
Cohesion: 0.22
Nodes (17): actionLabel(), buildConfigureRow(), buildConfirmedRow(), buildCyclingRow(), buildDots(), buildGeneratingRow(), buildSavingRow(), el() (+9 more)

### Community 18 - "createLiveBrowserSessionState"
Cohesion: 0.20
Nodes (14): createLiveBrowserSessionState(), clearHandled(), clearScrollY(), clearSession(), isHandled(), loadSession(), markHandled(), nextCheckpointRevision() (+6 more)

### Community 19 - "live-inject.mjs"
Cohesion: 0.06
Nodes (52): detectCsp(), INLINE_HEADER_SIGNALS, LAYOUT_EXTS, MONOREPO_HELPER_SIGNALS, NUXT_ROUTE_RULES_SIGNALS, NUXT_SECURITY_SIGNALS, SCAN_EXTS, SKIP_DIRS (+44 more)

### Community 20 - "refreshParamsPanel"
Cohesion: 0.22
Nodes (15): applyParamDefaults(), applyParamValue(), buildParamsPanel(), closedClipPath(), formatRangeValue(), getVisibleVariantEl(), hideParamsPanel(), openTunePopover() (+7 more)

### Community 21 - "renderAllPins"
Cohesion: 0.24
Nodes (15): beginEditPin(), buildAnnotationsForCapture(), buildPinElement(), cancelEditingPin(), finalizeEditingPin(), initAnnotOverlay(), localCoords(), onAnnotDown() (+7 more)

### Community 22 - "sync-agents-skills.mjs"
Cohesion: 0.13
Nodes (21): AGENTS_DIR, buildPlaceholders(), CLAUDE_DIR, DRY_RUN, DST_RULES, DST_SKILLS, ensureDir(), loadCommandNames() (+13 more)

### Community 23 - "critique-storage.mjs"
Cohesion: 0.36
Nodes (11): kebab(), listSnapshotsForSlug(), main(), nowFilenameStamp(), parseFrontmatter(), readLatestSnapshot(), readTrend(), serializeFrontmatter() (+3 more)

### Community 24 - "pull-hig.mjs"
Cohesion: 0.07
Nodes (65): abstractOf(), ALL_PLATFORMS, anchorEntries(), anchorMapFor(), cellText(), collapseBlankLines(), collectReferences(), coveredPlatformsLine() (+57 more)

### Community 25 - "graveyard-view.tsx"
Cohesion: 0.29
Nodes (6): GlitchText(), GlitchTextProps, SpoilerText(), SpoilerTextProps, GRAVEYARD_PROJECTS, GraveyardProject

### Community 26 - "dock.tsx"
Cohesion: 0.50
Nodes (4): Dock(), DOCK_ICON_MAP, DockItem(), DockItemProps

### Community 27 - "readLiveServerInfo"
Cohesion: 0.36
Nodes (8): readLiveServerInfo(), completeCli(), completeThroughServer(), parseArgs(), readServerInfo(), fetchServerStatus(), readServerInfo(), statusCli()

### Community 28 - "cleanup-deprecated.mjs"
Cohesion: 0.30
Nodes (11): buildTargetNames(), cleanSkillsLock(), cleanup(), DEPRECATED_NAMES, findProjectRoot(), findSkillsDirs(), HARNESS_DIRS, isImpeccableSkill() (+3 more)

### Community 29 - "sendEvent"
Cohesion: 0.22
Nodes (8): bufferToBase64(), captureAndEmit(), captureElementToBlob(), collectFontCssText(), inlineFontUrls(), loadModernScreenshot(), maybePrefetchPage(), sendEvent()

### Community 30 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (6): compat, __dirname, eslintConfig, __filename, @eslint/eslintrc@^3, @eslint/eslintrc

### Community 31 - "[slug]/page.tsx"
Cohesion: 0.36
Nodes (7): formatDate(), generateMetadata(), Params, PostPage(), PostBody(), Props, getPostBySlug()

### Community 32 - "image-distortion/app/page.js"
Cohesion: 0.29
Nodes (3): Home(), lenis@^1.1.20, lenis

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, sync:agents

### Community 36 - "window-context.tsx"
Cohesion: 0.18
Nodes (20): DESKTOP_PROJECTS, DesktopCanvas(), DesktopCanvasProps, DesktopIcon(), DesktopIconProps, DesktopProjectItem(), TopMenuBar(), TitleBar() (+12 more)

### Community 37 - "button.tsx"
Cohesion: 0.25
Nodes (8): Button(), buttonVariants, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @base-ui/react, class-variance-authority, cn

### Community 38 - "next"
Cohesion: 0.12
Nodes (8): inter, metadata, Home(), Scene, inter, metadata, nextConfig, next

### Community 39 - "hello.tsx"
Cohesion: 0.29
Nodes (6): greetings, Hello(), gsap@^3.12.7, @gsap/react@^2.1.2, gsap, @gsap/react

### Community 40 - "live-poll.mjs"
Cohesion: 0.50
Nodes (6): completionAckForAcceptResult(), completionTypeForAcceptResult(), buildPollReplyPayload(), pollCli(), postReply(), readServerInfo()

### Community 41 - "react"
Cohesion: 0.16
Nodes (7): DesktopProjectItemProps, Home(), Header, Framer(), index(), framer-motion, react

### Community 44 - "visitors/page.tsx"
Cohesion: 0.53
Nodes (4): metadata, VisitorsPage(), Now(), Section()

### Community 46 - "layout.tsx"
Cohesion: 0.06
Nodes (42): dnCursive, geist, metadata, RootLayout(), themeScript, Footer(), links, Header() (+34 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `image-distortion/app/page.js`, `image-distortion/components/Model.jsx`, `posts.ts`, `window-context.tsx`, `desktop-container.tsx`, `hello.tsx`, `package.json`, `dependencies`, `layout.tsx`, `graveyard-view.tsx`, `dock.tsx`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `handleClick()` (e.g. with `init()` and `teardown()`) actually correct?**
  _`handleClick()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `components.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `image-distortion/components/Model.jsx`, `desktop-container.tsx`, `react`, `package.json`, `visitors/page.tsx`, `dependencies`, `layout.tsx`, `dock.tsx`, `[slug]/page.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `handleKeyDown()` (e.g. with `init()` and `teardown()`) actually correct?**
  _`handleKeyDown()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `modern-screenshot.umd.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `image-distortion/app/page.js`, `image-distortion/components/Model.jsx`, `posts.ts`, `button.tsx`, `hello.tsx`, `package.json`, `layout.tsx`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._