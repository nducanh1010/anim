# Graph Report - anim  (2026-12-01)

## Corpus Check
- 416 files · ~1,323,143 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 109 file(s) not represented in the graph (top: .css 89, (none) 6, .avif 5)

## Summary
- 3525 nodes · 7757 edges · 165 communities (141 shown, 24 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 352 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b03efc9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- components.json
- modern-screenshot.umd.js
- make-posters.mjs
- posts.ts
- live-accept.mjs
- live-browser.js
- react
- handleClick
- design-parser.mjs
- live-server.mjs
- resumeSession
- react
- impeccable-paths.mjs
- lib
- live-session-store.mjs
- barPaletteForTheme
- compilerOptions
- ai-input-search.tsx
- createLiveBrowserSessionState
- live-inject.mjs
- refreshParamsPanel
- renderAllPins
- sync-agents-skills.mjs
- critique-storage.mjs
- pull-hig.mjs
- shared.js
- diagram.js
- scenes/lib.js
- cleanup-deprecated.mjs
- sendEvent
- photo.js
- Dock.tsx
- steps
- photos.mjs
- image-distortion/app/layout.js
- postcss.config.mjs
- desktop-canvas.tsx
- consistency.mjs
- ai-tool-calls.tsx
- rain-glass-background.tsx
- live-poll.mjs
- ripple/components/Model.jsx
- dependencies
- ref_node_fs
- switch-button.tsx
- ref_node_path
- icons.mjs
- live.mjs
- dotted-globe/effect.js
- start.mjs
- interface
- fx.js
- copy-lint.mjs
- gate.mjs
- bake.mjs
- print3d.js
- moments.mjs
- duotone-grade/effect.js
- shader
- perf.mjs
- frag
- _demo/shoot.mjs
- ui.js
- rng
- scripts/shoot.mjs
- loop
- backgrounds/check.mjs
- effects.mjs
- mountPrint
- build.js
- system.js
- kit.js
- moments/lib.js
- color
- mount
- layout/check.mjs
- split-reveal/object.js
- runWidth
- motion.js
- norm
- soft-light-bars/effect.js
- package.json
- sleep
- deal.mjs
- ai-loading.tsx
- mountProduct
- edge-glow/effect.js
- product-render/auto.js
- body
- withLoop
- stage
- body
- cn
- line-engraving/effect.js
- pick.js
- layout/layout.js
- s
- block
- clamp
- die
- applyFlags
- halftone-screen/effect.js
- ruled-grounds/effect.js
- dot-object/object.js
- product-turntable/object.js
- image-distortion/components/Model.jsx
- browserChecks
- gradient-mesh/effect.js
- validate-package.py
- _scenes/lint-glsl.mjs
- humanizer/package.json
- refsOf
- button.tsx
- _scenes/auto.js
- ai-prompt.tsx
- print-globe/object.js
- dotOf
- orb-sphere/effect.js
- dropdown-menu.tsx
- _print-core/auto.js
- picture-develops/moment.js
- marketplace.json
- shaderLint
- photo-chapters/moment.js
- chat/fragment.js
- word-highlight/moment.js
- { color, normalizePalette, readPalette, GLSL_LIB }
- bakeDraw
- ai-send.tsx
- updateBarContent
- god-rays/effect.js
- prism-dispersion/effect.js
- contact_links
- interface
- layout.tsx
- model.tsx
- scripts
- silk-folds/effect.js
- eslint.config.mjs
- spotlight-cone/effect.js
- next
- about-view.tsx
- image-distortion/app/page.js
- unsplash.ts
- photo-kit/demo.js
- init
- hello.tsx
- browserChecks
- staticChecks
- runSweep
- graveyard-view.tsx

## God Nodes (most connected - your core abstractions)
1. `lib()` - 148 edges
2. `react` - 62 edges
3. `shader()` - 60 edges
4. `sel()` - 48 edges
5. `loop()` - 46 edges
6. `shown()` - 45 edges
7. `inFixed()` - 42 edges
8. `cn()` - 41 edges
9. `bag()` - 41 edges
10. `palette()` - 41 edges

## Surprising Connections (you probably didn't know these)
- `sync()` --indirect_call--> `raf()`  [INFERRED]
  .agents/skills/design-taste-frontend/assets/effects/fx.js → lib-ref/image-distortion/app/page.js
- `destroy()` --indirect_call--> `raf()`  [INFERRED]
  .agents/skills/design-taste-frontend/assets/moments/cursor-spotlight/moment.js → lib-ref/image-distortion/app/page.js
- `destroy()` --indirect_call--> `raf()`  [INFERRED]
  .agents/skills/design-taste-frontend/assets/moments/liquid-type/moment.js → lib-ref/image-distortion/app/page.js
- `RootLayout()` --calls--> `cn()`  [EXTRACTED]
  app/layout.tsx → lib/utils.ts
- `WindowFrameProps` --references--> `WindowId`  [EXTRACTED]
  components/os/window-frame.tsx → lib/os/types.ts

## Import Cycles
- None detected.

## Communities (165 total, 24 thin omitted)

### Community 0 - "components.json"
Cohesion: 0.08
Nodes (23): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+15 more)

### Community 1 - "modern-screenshot.umd.js"
Cohesion: 0.06
Nodes (64): DARK, deal(), FLAT_TYPES, HERE, OWN_LOUD, random(), roleOf(), strHash() (+56 more)

### Community 2 - "make-posters.mjs"
Cohesion: 0.11
Nodes (14): args, child, guard, here, kill(), MIME, opt(), portFile (+6 more)

### Community 3 - "posts.ts"
Cohesion: 0.12
Nodes (25): BlogIndex(), metadata, formatDate(), generateMetadata(), generateStaticParams(), Params, PostPage(), DesktopContainerProps (+17 more)

### Community 4 - "live-accept.mjs"
Cohesion: 0.10
Nodes (38): hasGeneratedHeader(), HEADER_MARKERS, isGeneratedFile(), isGitIgnored(), acceptCli(), argVal(), deindentContent(), detectCommentSyntax() (+30 more)

### Community 5 - "live-browser.js"
Cohesion: 0.11
Nodes (36): buildCollapsible(), buildColorModels(), buildListHtml(), buildRadiiModels(), buildTypographyModels(), copyToClipboard(), cssSafe(), escapeHtml() (+28 more)

### Community 6 - "react"
Cohesion: 0.10
Nodes (30): Magnetic, MagneticProps, ActionPills(), ActionPillsProps, BlueprintCard(), BlueprintCardProps, ContactCard(), ProjectCards() (+22 more)

### Community 7 - "handleClick"
Cohesion: 0.13
Nodes (35): cleanup(), clearAnnotations(), clearScrollY(), clearSession(), closeTunePopover(), connectSSE(), desc(), scheduleAcceptCleanup() (+27 more)

### Community 8 - "design-parser.mjs"
Cohesion: 0.16
Nodes (31): buildColor(), CANONICAL_SECTIONS, collectBullets(), collectColorValues(), collectParagraphs(), detectFormat(), extractColors(), extractComponents() (+23 more)

### Community 9 - "live-server.mjs"
Cohesion: 0.11
Nodes (26): acknowledgePendingEvent(), annotRoot, args, broadcast(), CONTEXT_DIR, createRequestHandler(), { detectScript, sessionPath, livePath }, __dirname (+18 more)

### Community 10 - "resumeSession"
Cohesion: 0.14
Nodes (23): checkpointPayload(), clearHandled(), compileShader(), cycleVariant(), extractContext(), handleGo(), hideShaderOverlay(), id8() (+15 more)

### Community 11 - "react"
Cohesion: 0.15
Nodes (6): TypewriterTextProps, Home(), Header, Framer(), index(), react

### Community 12 - "impeccable-paths.mjs"
Cohesion: 0.16
Nodes (19): CRITIQUE_DIR, firstExisting(), getDesignSidecarCandidates(), getDesignSidecarPath(), getImpeccableDir(), getLegacyLiveConfigPath(), getLegacyLiveServerPath(), getLiveAnnotationsDir() (+11 more)

### Community 13 - "lib"
Cohesion: 0.06
Nodes (135): lib(), add(), arrive(), audit(), backdrop(), barRoot(), beneath(), bordered() (+127 more)

### Community 14 - "live-session-store.mjs"
Cohesion: 0.13
Nodes (23): getLegacyLiveSessionsDir(), readLiveServerInfo(), completeCli(), completeThroughServer(), parseArgs(), readServerInfo(), parseArgs(), resumeCli() (+15 more)

### Community 15 - "barPaletteForTheme"
Cohesion: 0.18
Nodes (17): barPaletteForTheme(), buildDesignHeader(), defangOutsideHandlers(), designPanelCss(), detectPageTheme(), fetchDesignSystem(), initActionPicker(), initBar() (+9 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "ai-input-search.tsx"
Cohesion: 0.12
Nodes (29): AI_Input_Search(), AIInputSearchProps, DEFAULT_MODELS, DEFAULT_TOOLS, DEMO_SOURCES, demoRun(), EASE_OUT, FileChip() (+21 more)

### Community 18 - "createLiveBrowserSessionState"
Cohesion: 0.20
Nodes (14): createLiveBrowserSessionState(), clearHandled(), clearScrollY(), clearSession(), isHandled(), loadSession(), markHandled(), nextCheckpointRevision() (+6 more)

### Community 19 - "live-inject.mjs"
Cohesion: 0.21
Nodes (17): appendOriginToDirective(), buildTagBlock(), commentClose(), commentOpen(), CONFIG_PATH, __dirname, findCspMetaTags(), getAttr() (+9 more)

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

### Community 25 - "shared.js"
Cohesion: 0.06
Nodes (92): init(), PARAMS, init(), PARAMS, DATA, FULL, init(), MONTHS (+84 more)

### Community 26 - "diagram.js"
Cohesion: 0.05
Nodes (46): api, auto(), axesOf(), CAPS, clamp(), cleanName(), Diagram, ease() (+38 more)

### Community 27 - "scenes/lib.js"
Cohesion: 0.08
Nodes (50): destroy(), cloudCanvas(), mount(), mount(), mount(), mount(), mount(), mount() (+42 more)

### Community 28 - "cleanup-deprecated.mjs"
Cohesion: 0.27
Nodes (11): buildTargetNames(), cleanSkillsLock(), cleanup(), DEPRECATED_NAMES, findProjectRoot(), findSkillsDirs(), HARNESS_DIRS, isImpeccableSkill() (+3 more)

### Community 29 - "sendEvent"
Cohesion: 0.22
Nodes (8): bufferToBase64(), captureAndEmit(), captureElementToBlob(), collectFontCssText(), inlineFontUrls(), loadModernScreenshot(), maybePrefetchPage(), sendEvent()

### Community 30 - "photo.js"
Cohesion: 0.06
Nodes (61): FLAT, inks(), mount(), params, mount(), params, analyse(), analyses (+53 more)

### Community 31 - "Dock.tsx"
Cohesion: 0.09
Nodes (29): Actions, CheckGlyph(), ChevronGlyph(), clamp(), Dock(), DockItemData, DockMenu(), DockMenuItem (+21 more)

### Community 32 - "steps"
Cohesion: 0.11
Nodes (17): runs-on, steps, jobs, check, name, on, pull_request, push (+9 more)

### Community 33 - "photos.mjs"
Cohesion: 0.06
Nodes (69): ALIAS, argv, byId, cmdPath(), craftFits(), craftOf(), CRAFTS, credit() (+61 more)

### Community 36 - "desktop-canvas.tsx"
Cohesion: 0.13
Nodes (28): Home(), DesktopCanvas(), DesktopCanvasProps, DesktopContainer(), DesktopIcon(), DesktopIconProps, Dock(), DockIconImage() (+20 more)

### Community 37 - "consistency.mjs"
Cohesion: 0.03
Nodes (56): argv, asJson, AUDIENCE, BANNED, BUSY_EDGE, BUSY_RNG, CATEGORY, CHECKS (+48 more)

### Community 38 - "ai-tool-calls.tsx"
Cohesion: 0.18
Nodes (22): AIToolCalls(), AIToolCallsProps, CallRow(), DEMO_CALLS, EASE_OUT, ended(), failed(), iconFor() (+14 more)

### Community 39 - "rain-glass-background.tsx"
Cohesion: 0.22
Nodes (13): compile(), createPane(), Drop, dropSprite(), paintWater(), Pane, rainDrop(), RainGlassBackground() (+5 more)

### Community 40 - "live-poll.mjs"
Cohesion: 0.50
Nodes (6): completionAckForAcceptResult(), completionTypeForAcceptResult(), buildPollReplyPayload(), pollCli(), postReply(), readServerInfo()

### Community 41 - "ripple/components/Model.jsx"
Cohesion: 0.22
Nodes (10): Model(), setNewWave(), trackMousePos(), Scene(), useDimension(), useMouse(), fragment, vertex (+2 more)

### Community 42 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, framer-motion@^12.42.2, geist@^1.3.1, gh-pages@^6.3.0, gray-matter@^4.0.3, react@^19.0.0, @react-three/drei@^10.7.7, @react-three/fiber@^9.6.1 (+13 more)

### Community 43 - "ref_node_fs"
Cohesion: 0.20
Nodes (10): detectCsp(), INLINE_HEADER_SIGNALS, LAYOUT_EXTS, MONOREPO_HELPER_SIGNALS, NUXT_ROUTE_RULES_SIGNALS, NUXT_SECURITY_SIGNALS, SCAN_EXTS, SKIP_DIRS (+2 more)

### Community 44 - "switch-button.tsx"
Cohesion: 0.10
Nodes (25): Header(), ANIMATED_PROPS, ensureRevealStyle(), morph(), prefersReducedMotion(), RAY_ANGLES, RAYS, revealFrom() (+17 more)

### Community 45 - "ref_node_path"
Cohesion: 0.10
Nodes (18): files, here, fragments, index, LAST, names, ORDER, prev (+10 more)

### Community 46 - "icons.mjs"
Cohesion: 0.08
Nodes (54): ALIAS, argv, CACHE, checkCmd(), clean(), colours(), contentBox(), fetchCached() (+46 more)

### Community 47 - "live.mjs"
Cohesion: 0.20
Nodes (16): __dirname, ensureServerRunning(), globToRegex(), liveCli(), runScript(), safeParse(), scanForDrift(), cli() (+8 more)

### Community 48 - "dotted-globe/effect.js"
Cohesion: 0.08
Nodes (54): CITIES, earthSampler(), easeInOut(), easeOut(), fib(), hueIn(), LAKES, LAND (+46 more)

### Community 49 - "start.mjs"
Cohesion: 0.05
Nodes (45): ALIAS, allTypes, args, axisOrder(), axisVal(), block(), buttonInk(), dealTypes() (+37 more)

### Community 50 - "interface"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 51 - "fx.js"
Cohesion: 0.07
Nodes (45): BASE_UNIFORMS, CALM_SPOTS, clamp(), compose(), cssToHex(), DEFAULT_PALETTE, enforceBudget(), FOCAL (+37 more)

### Community 52 - "copy-lint.mjs"
Cohesion: 0.07
Nodes (47): APART, args, attrOf(), BLOCK, brandsOf(), CAST, CAST_CO, clip() (+39 more)

### Community 53 - "gate.mjs"
Cohesion: 0.05
Nodes (37): args, base, children, dot, FAMILY, files, fp, gateDir (+29 more)

### Community 54 - "bake.mjs"
Cohesion: 0.07
Nodes (38): addRing(), area(), args, bb, BOX, chains(), clipLine(), clipRing() (+30 more)

### Community 55 - "print3d.js"
Cohesion: 0.05
Nodes (42): EFFECT_LABEL, PAPERS, acquire(), atlas, CELL, colMajor(), COMMON_PARAMS, config (+34 more)

### Community 56 - "moments.mjs"
Cohesion: 0.09
Nodes (35): auditPage(), buildIndex(), cmdCheck(), cmdGallery(), cmdList(), cmdPick(), cmdServe(), cmdSheet() (+27 more)

### Community 57 - "duotone-grade/effect.js"
Cohesion: 0.13
Nodes (36): calmMax(), clamp01(), coverScale(), finish(), guard(), hueDist(), isMuddy(), isViolet() (+28 more)

### Community 58 - "shader"
Cohesion: 0.14
Nodes (26): mount(), params, tones(), uniforms(), violet(), lit(), mount(), params (+18 more)

### Community 59 - "perf.mjs"
Cohesion: 0.08
Nodes (31): analyse(), args, B, child, count(), cpuSnap(), die(), exited (+23 more)

### Community 60 - "frag"
Cohesion: 0.11
Nodes (29): at(), L(), mount(), params, tones(), uniforms(), mount(), params (+21 more)

### Community 61 - "_demo/shoot.mjs"
Cohesion: 0.12
Nodes (31): argv, buildIndex(), chrome(), cmdMake(), cmdProbe(), cmdShoot(), COSTS, decodePNG() (+23 more)

### Community 62 - "ui.js"
Cohesion: 0.09
Nodes (30): addPause(), AGAIN, bakeQueue, BASE, boxes, boxOf(), cache, css (+22 more)

### Community 63 - "rng"
Cohesion: 0.11
Nodes (29): BAYER4, fallbackCSS(), hash2(), makeNoise(), mountAscii(), buildAtlas(), draw(), layout() (+21 more)

### Community 64 - "scripts/shoot.mjs"
Cohesion: 0.09
Nodes (22): tilesMod, args, call(), child, defaultProfile(), guard, HEIGHTS, jumpTo() (+14 more)

### Community 65 - "loop"
Cohesion: 0.10
Nodes (17): init(), init(), init(), init(), init(), init(), secs(), init() (+9 more)

### Community 66 - "backgrounds/check.mjs"
Cohesion: 0.08
Nodes (21): allIds, args, boxIds, by, child, defaultProfile(), fails, guard (+13 more)

### Community 67 - "effects.mjs"
Cohesion: 0.10
Nodes (26): args, buildIndex(), checkFilters(), commands, ENUMS, FX, gallery(), INDEX (+18 more)

### Community 68 - "mountPrint"
Cohesion: 0.14
Nodes (29): destroy(), destroy(), isDarkPaper(), mountPrint(), adapt(), advance(), applyNarrow(), ensureGlyphs() (+21 more)

### Community 69 - "build.js"
Cohesion: 0.07
Nodes (53): glslProblems(), add(), AXES, axisAngle(), axisOf(), build(), BUILTIN, checkSpec() (+45 more)

### Community 70 - "system.js"
Cohesion: 0.14
Nodes (26): actionbar(), DAY_NAMES, DAYS, daySet(), faq(), forms(), glowOnHover(), GROUNDS (+18 more)

### Community 71 - "kit.js"
Cohesion: 0.10
Nodes (18): baseURI(), config, cssHex(), GLSL_BUILTINS, GLSL_FUTURE, GLSL_KEYWORDS, GLSL_TYPES, glslLint() (+10 more)

### Community 72 - "moments/lib.js"
Cohesion: 0.12
Nodes (15): clamp(), ease, inCard(), phone(), reduced(), scrub(), still(), stillWhy() (+7 more)

### Community 73 - "color"
Cohesion: 0.14
Nodes (29): fallback(), mount(), params, tones(), uniforms(), normalizePalette(), paletteKind(), makeLayer() (+21 more)

### Community 74 - "mount"
Cohesion: 0.25
Nodes (14): makeGL(), mount(), applyMask(), ctxLine(), draw(), dropSurface(), fit(), glFlush() (+6 more)

### Community 75 - "layout/check.mjs"
Cohesion: 0.09
Nodes (19): args, child, chrome, defaultProfile(), guard, here, { heroes }, kill() (+11 more)

### Community 76 - "split-reveal/object.js"
Cohesion: 0.28
Nodes (18): DEFAULT_SEQUENCE, mount(), DEFAULT_PHOTO, mount(), mount(), clamp(), cover(), fallbackImage() (+10 more)

### Community 77 - "runWidth"
Cohesion: 0.12
Nodes (21): auditFindings(), clusterLooks(), extrasFindings(), groupLike(), groupSame(), invertedLook(), isLocal(), lookName() (+13 more)

### Community 78 - "motion.js"
Cohesion: 0.19
Nodes (19): boxOf(), counts(), enter(), enterSteps(), fontsIn(), hostOf(), init(), jump() (+11 more)

### Community 79 - "norm"
Cohesion: 0.15
Nodes (18): addressMod, areaMod, basicsMod, CDP, copyChecks(), copyTerms(), holds(), holdsAny() (+10 more)

### Community 80 - "soft-light-bars/effect.js"
Cohesion: 0.24
Nodes (19): alpha(), banned(), blendsClean(), companion(), darkLight(), fallback(), guard(), hueGap() (+11 more)

### Community 81 - "package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9, eslint-config-next@15.1.5, @eslint/eslintrc@^3, postcss@^8, shadcn@^4.23.0, tailwindcss@^3.4.1, @types/node@^20 (+16 more)

### Community 82 - "sleep"
Cohesion: 0.22
Nodes (14): cropTo(), deadIoPass(), glFallbackPass(), hiddenNow(), hiddenWalk(), lose(), narrowPass(), reducedPass() (+6 more)

### Community 83 - "deal.mjs"
Cohesion: 0.15
Nodes (16): args, darkIds(), dealOnce(), draw(), fits(), HAS, here, hero (+8 more)

### Community 84 - "ai-loading.tsx"
Cohesion: 0.14
Nodes (20): advanceDemo(), AgentStep, AgentStepStatus, AILoadingState(), AILoadingStateProps, DEMO_STEPS, DemoPosition, EASE_OUT (+12 more)

### Community 85 - "mountProduct"
Cohesion: 0.33
Nodes (15): el(), mountProduct(), clearInner(), done(), layout(), measureStill(), mountLive(), palette() (+7 more)

### Community 86 - "edge-glow/effect.js"
Cohesion: 0.46
Nodes (7): clearOfViolet(), crossesViolet(), mount(), neighbour(), params, tones(), uniforms()

### Community 87 - "product-render/auto.js"
Cohesion: 0.21
Nodes (14): apply(), ATTRS, cache, claimed, json(), mountAll(), optsOf(), placeOf() (+6 more)

### Community 88 - "body"
Cohesion: 0.14
Nodes (13): description, label, options, placeholder, body, attributes, id, type (+5 more)

### Community 89 - "withLoop"
Cohesion: 0.20
Nodes (10): init(), init(), DATA, init(), PREV, isStill(), withLoop(), init() (+2 more)

### Community 90 - "stage"
Cohesion: 0.33
Nodes (13): renderScale(), hasWebGL(), reducedMotion(), stage(), draw(), fallBack(), fit(), flatFrame() (+5 more)

### Community 91 - "body"
Cohesion: 0.17
Nodes (11): description, label, body, attributes, id, type, validations, description (+3 more)

### Community 92 - "cn"
Cohesion: 0.17
Nodes (15): Caret(), createRandom(), DEFAULT_SEQUENCES, getTypingDelay(), KEY_ROWS, neighbours(), Position, Screen (+7 more)

### Community 93 - "line-engraving/effect.js"
Cohesion: 0.32
Nodes (12): resolveParams(), clamp(), f1(), fallback(), holdStill(), inkOf(), layout(), lin() (+4 more)

### Community 94 - "pick.js"
Cohesion: 0.28
Nodes (12): clashes(), dealable(), filterEffects(), fitsKind(), kindOf(), KINDS, parseSlot(), pick() (+4 more)

### Community 95 - "layout/layout.js"
Cohesion: 0.37
Nodes (12): collage(), film(), init(), letters(), liveWord(), lockLines(), other(), phone() (+4 more)

### Community 97 - "block"
Cohesion: 0.21
Nodes (14): allow(), applyWaivers(), block(), errorReason(), guard, killTree(), readJson(), readLedger() (+6 more)

### Community 98 - "clamp"
Cohesion: 0.19
Nodes (20): clamp(), cssHex(), filmicInv(), filmicJs(), fromOklab(), gam22(), groundPalette(), hexRgb() (+12 more)

### Community 99 - "die"
Cohesion: 0.27
Nodes (9): CDP, die(), findChrome(), inProject(), launch(), perf(), serve(), shot() (+1 more)

### Community 100 - "applyFlags"
Cohesion: 0.40
Nodes (6): applyFlags(), fileAt(), findPage(), isUrl(), kindArg(), slash()

### Community 101 - "halftone-screen/effect.js"
Cohesion: 0.38
Nodes (10): clamp(), f1(), fallback(), inks(), layout(), lin(), mount(), params (+2 more)

### Community 102 - "ruled-grounds/effect.js"
Cohesion: 0.38
Nodes (10): clean(), fallback(), geometry(), inBand(), lightAt(), mount(), params, step() (+2 more)

### Community 103 - "dot-object/object.js"
Cohesion: 0.27
Nodes (10): cutOut(), DEFAULT_PHOTO, lin(), LUT, mount(), build(), upload(), oklab() (+2 more)

### Community 104 - "product-turntable/object.js"
Cohesion: 0.24
Nodes (10): CAM, cross(), dot(), fitCamera(), FORMS, LABELS, NAMES, norm() (+2 more)

### Community 105 - "image-distortion/components/Model.jsx"
Cohesion: 0.21
Nodes (7): projects, Model(), Scene(), fragment, vertex, useDimension(), useMouse()

### Community 106 - "browserChecks"
Cohesion: 0.33
Nodes (6): freshProfile(), inProject(), opt(), profileBase(), roundsArg(), str()

### Community 107 - "gradient-mesh/effect.js"
Cohesion: 0.33
Nodes (9): ADD, at(), DEAL, L(), mount(), params, sat(), tones() (+1 more)

### Community 109 - "_scenes/lint-glsl.mjs"
Cohesion: 0.20
Nodes (6): GLSL_PRINT, files, here, MUST_CATCH, MUST_PASS, OBJECTS

### Community 110 - "humanizer/package.json"
Cohesion: 0.22
Nodes (8): description, keywords, license, name, pi, skills, private, repository

### Community 111 - "refsOf"
Cohesion: 0.22
Nodes (9): attrs(), cssRefs(), jsRefs(), kindOf(), local(), metas(), refsOf(), stripRef() (+1 more)

### Community 112 - "button.tsx"
Cohesion: 0.25
Nodes (8): Button(), buttonVariants, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @base-ui/react, class-variance-authority, cn

### Community 113 - "_scenes/auto.js"
Cohesion: 0.36
Nodes (7): claimed, IDS, json(), LOOPING, mountAll(), scenes, srcOf()

### Community 114 - "ai-prompt.tsx"
Cohesion: 0.13
Nodes (25): AI_Prompt(), AIPromptProps, AttachmentChip(), carryEffort(), CommandMenu(), CommandPill(), DEFAULT_COMMANDS, DEFAULT_MODELS (+17 more)

### Community 116 - "dotOf"
Cohesion: 0.47
Nodes (6): activeIn(), below(), dotOf(), findProject(), lastTouch(), unarmedPage()

### Community 117 - "orb-sphere/effect.js"
Cohesion: 0.38
Nodes (10): clamp(), fallback(), lc(), lin(), mount(), noLavender(), params, placeOrb() (+2 more)

### Community 118 - "dropdown-menu.tsx"
Cohesion: 0.16
Nodes (15): ModelMenu(), ToolPill(), useContentWidth(), EffortBars(), EffortMenu(), ModelMenu(), DropdownMenu(), DropdownMenuCheckboxItem() (+7 more)

### Community 119 - "_print-core/auto.js"
Cohesion: 0.47
Nodes (5): claimed, json(), mountAll(), placeOf(), prints

### Community 121 - "marketplace.json"
Cohesion: 0.25
Nodes (7): description, name, owner, name, url, plugins, $schema

### Community 122 - "shaderLint"
Cohesion: 0.50
Nodes (4): glslIn(), isGLSL(), lintGLSL(), shaderLint()

### Community 141 - "bakeDraw"
Cohesion: 0.22
Nodes (14): bakeDpr(), bakeDraw(), bakeOne(), grounds(), groundSpec(), liveOn(), mountAt(), nextBake() (+6 more)

### Community 142 - "ai-send.tsx"
Cohesion: 0.20
Nodes (12): AISend(), AISendProps, AutoHeight(), DEMO_DRAFT, DEMO_TEXT, DraftEmail, EASE_DRAWER, EASE_OUT (+4 more)

### Community 143 - "updateBarContent"
Cohesion: 0.22
Nodes (17): actionLabel(), buildConfigureRow(), buildConfirmedRow(), buildCyclingRow(), buildDots(), buildGeneratingRow(), buildSavingRow(), el() (+9 more)

### Community 144 - "god-rays/effect.js"
Cohesion: 0.50
Nodes (7): aim(), fits(), mount(), params, tones(), uniforms(), warm()

### Community 145 - "prism-dispersion/effect.js"
Cohesion: 0.50
Nodes (7): hd(), layout(), mount(), params, spectrumCentre(), tones(), uniforms()

### Community 146 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 147 - "interface"
Cohesion: 0.40
Nodes (4): interface, default_prompt, display_name, short_description

### Community 148 - "layout.tsx"
Cohesion: 0.20
Nodes (8): dnCursive, inter, metadata, RootLayout(), themeScript, Footer(), links, SkipLink()

### Community 149 - "model.tsx"
Cohesion: 0.21
Nodes (11): RippleShader, RippleShaderComponent(), RippleShaderProps, Model(), setNewWave(), trackMousePos(), ModelProps, fragmentShader (+3 more)

### Community 150 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, deploy, deploy:gh-io, dev, lint, start, sync:agents

### Community 151 - "silk-folds/effect.js"
Cohesion: 0.52
Nodes (6): cool(), mount(), params, sheenTurn(), tones(), uniforms()

### Community 152 - "eslint.config.mjs"
Cohesion: 0.29
Nodes (4): compat, __dirname, eslintConfig, __filename

### Community 153 - "spotlight-cone/effect.js"
Cohesion: 0.67
Nodes (5): mount(), params, poolX(), tones(), uniforms()

### Community 154 - "next"
Cohesion: 0.07
Nodes (16): metadata, VisitorsPage(), Now(), Section(), DesktopProjectItemProps, Project, PROJECTS, inter (+8 more)

### Community 155 - "about-view.tsx"
Cohesion: 0.33
Nodes (6): AboutView(), CAPABILITIES, CheckmarkBadge(), TabId, TabItem, TABS

### Community 156 - "image-distortion/app/page.js"
Cohesion: 0.33
Nodes (3): Home(), lenis@^1.1.20, lenis

### Community 157 - "unsplash.ts"
Cohesion: 0.33
Nodes (4): PublicPhotoResult, unsplash, unsplash-js@^8.0.1, unsplash-js

### Community 158 - "photo-kit/demo.js"
Cohesion: 0.22
Nodes (11): demo(), esc(), q, creditsLine(), photoCredit(), demo(), esc(), PALETTES (+3 more)

### Community 159 - "init"
Cohesion: 0.18
Nodes (5): init(), init(), reset(), init(), POINTER_SVG

### Community 160 - "hello.tsx"
Cohesion: 0.29
Nodes (5): greetings, gsap@^3.12.7, @gsap/react@^2.1.2, gsap, @gsap/react

### Community 161 - "browserChecks"
Cohesion: 0.40
Nodes (6): browserChecks(), copyChecks(), errLine(), left(), parseJson(), rmProfile()

### Community 162 - "staticChecks"
Cohesion: 0.40
Nodes (6): codeOnly(), hashOf(), kitIndex(), kitTwin(), norm(), staticChecks()

### Community 163 - "runSweep"
Cohesion: 0.67
Nodes (4): bySev(), clean(), lostFindings(), runSweep()

### Community 164 - "graveyard-view.tsx"
Cohesion: 0.29
Nodes (7): GlitchText(), GlitchTextProps, SpoilerText(), SpoilerTextProps, GraveyardView(), GRAVEYARD_PROJECTS, GraveyardProject

## Knowledge Gaps
- **1 isolated node(s):** `{ color, normalizePalette, readPalette, GLSL_LIB }`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1041 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `posts.ts`, `react`, `ai-send.tsx`, `ai-input-search.tsx`, `model.tsx`, `next`, `about-view.tsx`, `image-distortion/app/page.js`, `Dock.tsx`, `hello.tsx`, `graveyard-view.tsx`, `desktop-canvas.tsx`, `ai-tool-calls.tsx`, `rain-glass-background.tsx`, `ripple/components/Model.jsx`, `dependencies`, `switch-button.tsx`, `package.json`, `ai-loading.tsx`, `cn`, `image-distortion/components/Model.jsx`, `ai-prompt.tsx`, `dropdown-menu.tsx`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Are the 51 inferred relationships involving `lib()` (e.g. with `arrive()` and `audit()`) actually correct?**
  _`lib()` has 51 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ color, normalizePalette, readPalette, GLSL_LIB }` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `components.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `lib()` connect `lib` to `consistency.mjs`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `shader()` (e.g. with `fx.js` and `draw()`) actually correct?**
  _`shader()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `modern-screenshot.umd.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06237424547283702 - nodes in this community are weakly interconnected._