# Graph Report - next_anim  (2026-11-30)

## Corpus Check
- 403 files · ~1,306,323 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 108 file(s) not represented in the graph (top: .css 89, (none) 5, .avif 5)

## Summary
- 3406 nodes · 7628 edges · 151 communities (129 shown, 22 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 354 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8116f938`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- components.json
- modern-screenshot.umd.js
- image-distortion/components/Model.jsx
- posts.ts
- live-accept.mjs
- live-browser.js
- terminal-view.tsx
- handleClick
- design-parser.mjs
- live-server.mjs
- resumeSession
- package.json
- impeccable-paths.mjs
- lib
- live-session-store.mjs
- barPaletteForTheme
- compilerOptions
- ai-prompt.tsx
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
- nav.tsx
- raf
- photos.mjs
- image-distortion/app/layout.js
- postcss.config.mjs
- desktop-canvas.tsx
- consistency.mjs
- ai-tool-calls.tsx
- rain-glass-background.tsx
- live-poll.mjs
- react
- graveyard-view.tsx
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
- make-posters.mjs
- sleep
- deal.mjs
- ai-loading.tsx
- mountProduct
- edge-glow/effect.js
- product-render/auto.js
- frameAlong
- withLoop
- stage
- build
- cn
- line-engraving/effect.js
- pick.js
- layout/layout.js
- s
- block
- clamp
- die
- staticChecks
- halftone-screen/effect.js
- ruled-grounds/effect.js
- dot-object/object.js
- product-turntable/object.js
- init
- browserChecks
- gradient-mesh/effect.js
- poolCap
- _scenes/lint-glsl.mjs
- normalizePalette
- refsOf
- ai-input-search.tsx
- _scenes/auto.js
- ref_node_url
- print-globe/object.js
- dotOf
- orb-sphere/effect.js
- fluted-glass/effect.js
- _print-core/auto.js
- picture-develops/moment.js
- _print-core/demo.js
- shaderLint
- photo-chapters/moment.js
- chat/fragment.js
- word-highlight/moment.js
- { color, normalizePalette, readPalette, GLSL_LIB }
- ref_node_child_process
- bakeDraw
- contour-lines/effect.js
- visitors/page.tsx
- cn
- dropdown-menu.tsx
- cmdShoot
- model.tsx
- scripts
- about-view.tsx

## God Nodes (most connected - your core abstractions)
1. `lib()` - 148 edges
2. `shader()` - 60 edges
3. `react` - 60 edges
4. `sel()` - 48 edges
5. `loop()` - 46 edges
6. `shown()` - 45 edges
7. `inFixed()` - 42 edges
8. `cn()` - 41 edges
9. `bag()` - 41 edges
10. `palette()` - 41 edges

## Surprising Connections (you probably didn't know these)
- `destroy()` --indirect_call--> `raf()`  [INFERRED]
  .agents/skills/design-taste-frontend/assets/moments/cursor-spotlight/moment.js → lib-ref/image-distortion/app/page.js
- `destroy()` --indirect_call--> `raf()`  [INFERRED]
  .agents/skills/design-taste-frontend/assets/moments/liquid-type/moment.js → lib-ref/image-distortion/app/page.js
- `sync()` --indirect_call--> `raf()`  [INFERRED]
  .agents/skills/design-taste-frontend/assets/effects/fx.js → lib-ref/image-distortion/app/page.js
- `stop()` --indirect_call--> `raf()`  [INFERRED]
  .agents/skills/design-taste-frontend/assets/objects/_print-core/print3d.js → lib-ref/image-distortion/app/page.js
- `sync()` --indirect_call--> `raf()`  [INFERRED]
  .agents/skills/design-taste-frontend/assets/objects/_print-core/print3d.js → lib-ref/image-distortion/app/page.js

## Import Cycles
- None detected.

## Communities (151 total, 22 thin omitted)

### Community 0 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 1 - "modern-screenshot.umd.js"
Cohesion: 0.09
Nodes (53): ae(), be(), bt(), Ce(), Ct(), de(), dt(), _e() (+45 more)

### Community 2 - "image-distortion/components/Model.jsx"
Cohesion: 0.07
Nodes (22): Magnetic, MagneticProps, TypewriterTextProps, Home(), projects, Model(), Scene(), fragment (+14 more)

### Community 3 - "posts.ts"
Cohesion: 0.11
Nodes (26): BlogIndex(), metadata, formatDate(), generateMetadata(), generateStaticParams(), Params, PostPage(), Home() (+18 more)

### Community 4 - "live-accept.mjs"
Cohesion: 0.10
Nodes (38): hasGeneratedHeader(), HEADER_MARKERS, isGeneratedFile(), isGitIgnored(), acceptCli(), argVal(), deindentContent(), detectCommentSyntax() (+30 more)

### Community 5 - "live-browser.js"
Cohesion: 0.10
Nodes (41): bufferToBase64(), buildCollapsible(), buildColorModels(), buildListHtml(), buildRadiiModels(), buildTypographyModels(), captureElementToBlob(), collectFontCssText() (+33 more)

### Community 6 - "terminal-view.tsx"
Cohesion: 0.09
Nodes (31): SearchSource, SearchTool, DraftEmail, ToolCallItem, ActionPills(), ActionPillsProps, BlueprintCard(), BlueprintCardProps (+23 more)

### Community 7 - "handleClick"
Cohesion: 0.12
Nodes (36): cleanup(), clearAnnotations(), clearScrollY(), clearSession(), closeTunePopover(), connectSSE(), desc(), handleAccept() (+28 more)

### Community 8 - "design-parser.mjs"
Cohesion: 0.16
Nodes (31): buildColor(), CANONICAL_SECTIONS, collectBullets(), collectColorValues(), collectParagraphs(), detectFormat(), extractColors(), extractComponents() (+23 more)

### Community 9 - "live-server.mjs"
Cohesion: 0.10
Nodes (29): getDesignSidecarPath(), removeLiveServerInfo(), acknowledgePendingEvent(), annotRoot, args, broadcast(), CONTEXT_DIR, createRequestHandler() (+21 more)

### Community 10 - "resumeSession"
Cohesion: 0.14
Nodes (28): actionLabel(), buildConfigureRow(), buildDots(), buildGeneratingRow(), captureAndEmit(), clearHandled(), compileShader(), cycleVariant() (+20 more)

### Community 11 - "package.json"
Cohesion: 0.04
Nodes (69): Button(), buttonVariants, compat, __dirname, eslintConfig, __filename, dependencies, @base-ui/react@^1.9.0 (+61 more)

### Community 12 - "impeccable-paths.mjs"
Cohesion: 0.19
Nodes (15): CRITIQUE_DIR, firstExisting(), getDesignSidecarCandidates(), getImpeccableDir(), getLegacyLiveConfigPath(), getLiveAnnotationsDir(), getLiveConfigPath(), getLiveDir() (+7 more)

### Community 13 - "lib"
Cohesion: 0.06
Nodes (135): lib(), add(), arrive(), audit(), backdrop(), barRoot(), beneath(), bordered() (+127 more)

### Community 14 - "live-session-store.mjs"
Cohesion: 0.12
Nodes (24): getLegacyLiveServerPath(), getLegacyLiveSessionsDir(), readLiveServerInfo(), completeCli(), completeThroughServer(), parseArgs(), readServerInfo(), parseArgs() (+16 more)

### Community 15 - "barPaletteForTheme"
Cohesion: 0.13
Nodes (28): barPaletteForTheme(), buildConfirmedRow(), buildDesignHeader(), buildParamsPanel(), buildSavingRow(), defangOutsideHandlers(), designPanelCss(), detectPageTheme() (+20 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "ai-prompt.tsx"
Cohesion: 0.13
Nodes (23): AI_Prompt(), AIPromptProps, AttachmentChip(), carryEffort(), CommandMenu(), CommandPill(), DEFAULT_COMMANDS, DEFAULT_MODELS (+15 more)

### Community 18 - "createLiveBrowserSessionState"
Cohesion: 0.20
Nodes (14): createLiveBrowserSessionState(), clearHandled(), clearScrollY(), clearSession(), isHandled(), loadSession(), markHandled(), nextCheckpointRevision() (+6 more)

### Community 19 - "live-inject.mjs"
Cohesion: 0.21
Nodes (17): appendOriginToDirective(), buildTagBlock(), commentClose(), commentOpen(), CONFIG_PATH, __dirname, findCspMetaTags(), getAttr() (+9 more)

### Community 20 - "refreshParamsPanel"
Cohesion: 0.24
Nodes (14): applyParamDefaults(), applyParamValue(), buildCyclingRow(), closedClipPath(), getVisibleVariantEl(), hideParamsPanel(), openTunePopover(), parseVariantParams() (+6 more)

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
Nodes (49): destroy(), cloudCanvas(), mount(), mount(), mount(), mount(), mount(), mount() (+41 more)

### Community 28 - "cleanup-deprecated.mjs"
Cohesion: 0.30
Nodes (11): buildTargetNames(), cleanSkillsLock(), cleanup(), DEPRECATED_NAMES, findProjectRoot(), findSkillsDirs(), HARNESS_DIRS, isImpeccableSkill() (+3 more)

### Community 29 - "sendEvent"
Cohesion: 0.40
Nodes (4): checkpointPayload(), maybePrefetchPage(), sendCheckpoint(), sendEvent()

### Community 30 - "photo.js"
Cohesion: 0.05
Nodes (65): FLAT, inks(), mount(), params, mount(), params, demo(), esc() (+57 more)

### Community 31 - "nav.tsx"
Cohesion: 0.07
Nodes (18): dnCursive, geist, metadata, RootLayout(), themeScript, Footer(), links, greetings (+10 more)

### Community 32 - "raf"
Cohesion: 0.40
Nodes (3): destroy(), destroy(), raf()

### Community 33 - "photos.mjs"
Cohesion: 0.06
Nodes (69): ALIAS, argv, byId, cmdPath(), craftFits(), craftOf(), CRAFTS, credit() (+61 more)

### Community 36 - "desktop-canvas.tsx"
Cohesion: 0.10
Nodes (35): DESKTOP_PROJECTS, DesktopCanvas(), DesktopCanvasProps, DesktopContainer(), DesktopIcon(), DesktopIconProps, DesktopProjectItem(), DesktopProjectItemProps (+27 more)

### Community 37 - "consistency.mjs"
Cohesion: 0.03
Nodes (58): argv, asJson, AUDIENCE, BANNED, BUSY_EDGE, BUSY_RNG, CATEGORY, CHECKS (+50 more)

### Community 38 - "ai-tool-calls.tsx"
Cohesion: 0.19
Nodes (21): AIToolCalls(), AIToolCallsProps, CallRow(), DEMO_CALLS, EASE_OUT, ended(), failed(), iconFor() (+13 more)

### Community 39 - "rain-glass-background.tsx"
Cohesion: 0.20
Nodes (14): frame(), compile(), createPane(), Drop, dropSprite(), paintWater(), Pane, rainDrop() (+6 more)

### Community 40 - "live-poll.mjs"
Cohesion: 0.50
Nodes (6): completionAckForAcceptResult(), completionTypeForAcceptResult(), buildPollReplyPayload(), pollCli(), postReply(), readServerInfo()

### Community 41 - "react"
Cohesion: 0.25
Nodes (4): Home(), Header, Framer(), index()

### Community 42 - "graveyard-view.tsx"
Cohesion: 0.29
Nodes (6): GlitchText(), GlitchTextProps, SpoilerText(), SpoilerTextProps, GRAVEYARD_PROJECTS, GraveyardProject

### Community 43 - "ref_node_fs"
Cohesion: 0.20
Nodes (10): detectCsp(), INLINE_HEADER_SIGNALS, LAYOUT_EXTS, MONOREPO_HELPER_SIGNALS, NUXT_ROUTE_RULES_SIGNALS, NUXT_SECURITY_SIGNALS, SCAN_EXTS, SKIP_DIRS (+2 more)

### Community 44 - "switch-button.tsx"
Cohesion: 0.11
Nodes (22): Header(), ANIMATED_PROPS, ensureRevealStyle(), morph(), prefersReducedMotion(), RAY_ANGLES, RAYS, revealFrom() (+14 more)

### Community 45 - "ref_node_path"
Cohesion: 0.09
Nodes (19): files, here, glslProblems(), fragments, index, LAST, names, ORDER (+11 more)

### Community 46 - "icons.mjs"
Cohesion: 0.09
Nodes (41): ALIAS, argv, CACHE, clean(), colours(), contentBox(), fetchCached(), findCmd() (+33 more)

### Community 47 - "live.mjs"
Cohesion: 0.20
Nodes (16): __dirname, ensureServerRunning(), globToRegex(), liveCli(), runScript(), safeParse(), scanForDrift(), cli() (+8 more)

### Community 48 - "dotted-globe/effect.js"
Cohesion: 0.08
Nodes (56): CITIES, earthSampler(), easeInOut(), easeOut(), fib(), hueIn(), LAKES, LAND (+48 more)

### Community 49 - "start.mjs"
Cohesion: 0.05
Nodes (45): ALIAS, allTypes, args, axisOrder(), axisVal(), block(), buttonInk(), dealTypes() (+37 more)

### Community 50 - "interface"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 51 - "fx.js"
Cohesion: 0.06
Nodes (49): BASE_UNIFORMS, CALM_SPOTS, clamp(), compile(), compose(), cssToHex(), DEFAULT_PALETTE, enforceBudget() (+41 more)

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
Cohesion: 0.07
Nodes (32): atlas, CELL, colMajor(), COMMON_PARAMS, config, cross(), DEFAULT_PALETTE, definePrint() (+24 more)

### Community 56 - "moments.mjs"
Cohesion: 0.09
Nodes (35): auditPage(), buildIndex(), cmdCheck(), cmdGallery(), cmdList(), cmdPick(), cmdServe(), cmdSheet() (+27 more)

### Community 57 - "duotone-grade/effect.js"
Cohesion: 0.13
Nodes (36): calmMax(), clamp01(), coverScale(), finish(), guard(), hueDist(), isMuddy(), isViolet() (+28 more)

### Community 58 - "shader"
Cohesion: 0.11
Nodes (32): mount(), params, tones(), uniforms(), violet(), HAS_WEBGL(), prepareHost(), shader() (+24 more)

### Community 59 - "perf.mjs"
Cohesion: 0.08
Nodes (31): analyse(), args, B, child, count(), cpuSnap(), die(), exited (+23 more)

### Community 60 - "frag"
Cohesion: 0.11
Nodes (29): at(), L(), mount(), params, tones(), uniforms(), mount(), params (+21 more)

### Community 61 - "_demo/shoot.mjs"
Cohesion: 0.13
Nodes (19): argv, buildIndex(), COSTS, DIR, encodePNG(), FITS, fwd(), hasScenes() (+11 more)

### Community 62 - "ui.js"
Cohesion: 0.09
Nodes (30): addPause(), AGAIN, bakeQueue, BASE, boxes, boxOf(), cache, css (+22 more)

### Community 63 - "rng"
Cohesion: 0.16
Nodes (20): BAYER4, fallbackCSS(), hash2(), makeNoise(), mountAscii(), buildAtlas(), draw(), layout() (+12 more)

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
Cohesion: 0.19
Nodes (25): isDarkPaper(), mountPrint(), adapt(), advance(), applyNarrow(), ensureGlyphs(), fit(), frameEmpty() (+17 more)

### Community 69 - "build.js"
Cohesion: 0.09
Nodes (22): AXES, BUILTIN, FILL, FINISH, hexRgb(), I3, knownKind, LENGTH_ARRAYS (+14 more)

### Community 70 - "system.js"
Cohesion: 0.14
Nodes (26): actionbar(), DAY_NAMES, DAYS, daySet(), faq(), forms(), glowOnHover(), GROUNDS (+18 more)

### Community 71 - "kit.js"
Cohesion: 0.10
Nodes (22): creditsLine(), demo(), esc(), PALETTES, baseURI(), config, credit(), creditEntry() (+14 more)

### Community 72 - "moments/lib.js"
Cohesion: 0.11
Nodes (14): clamp(), ease, phone(), reduced(), scrub(), still(), stillWhy(), BASE (+6 more)

### Community 73 - "color"
Cohesion: 0.18
Nodes (23): color, makeLayer(), mount(), calmAt(), colours(), count(), draw(), drawGrid() (+15 more)

### Community 74 - "mount"
Cohesion: 0.15
Nodes (21): config, lifecycle(), loop(), sync(), makeGL(), makeNoise(), mount(), applyMask() (+13 more)

### Community 75 - "layout/check.mjs"
Cohesion: 0.09
Nodes (19): args, child, chrome, defaultProfile(), guard, here, { heroes }, kill() (+11 more)

### Community 76 - "split-reveal/object.js"
Cohesion: 0.28
Nodes (19): DEFAULT_SEQUENCE, mount(), DEFAULT_PHOTO, mount(), mount(), clamp(), cover(), fallbackImage() (+11 more)

### Community 77 - "runWidth"
Cohesion: 0.12
Nodes (23): auditFindings(), bySev(), clean(), clusterLooks(), extrasFindings(), groupLike(), groupSame(), invertedLook() (+15 more)

### Community 78 - "motion.js"
Cohesion: 0.19
Nodes (19): boxOf(), counts(), enter(), enterSteps(), fontsIn(), hostOf(), init(), jump() (+11 more)

### Community 79 - "norm"
Cohesion: 0.14
Nodes (19): addressMod, areaMod, basicsMod, CDP, copyChecks(), copyTerms(), holds(), holdsAny() (+11 more)

### Community 80 - "soft-light-bars/effect.js"
Cohesion: 0.24
Nodes (19): alpha(), banned(), blendsClean(), companion(), darkLight(), fallback(), guard(), hueGap() (+11 more)

### Community 81 - "make-posters.mjs"
Cohesion: 0.11
Nodes (14): args, child, guard, here, kill(), MIME, opt(), portFile (+6 more)

### Community 82 - "sleep"
Cohesion: 0.22
Nodes (14): cropTo(), deadIoPass(), glFallbackPass(), hiddenNow(), hiddenWalk(), lose(), narrowPass(), reducedPass() (+6 more)

### Community 83 - "deal.mjs"
Cohesion: 0.15
Nodes (16): args, darkIds(), dealOnce(), draw(), fits(), HAS, here, hero (+8 more)

### Community 84 - "ai-loading.tsx"
Cohesion: 0.16
Nodes (18): advanceDemo(), AgentStep, AgentStepStatus, AILoadingState(), AILoadingStateProps, DEMO_STEPS, DemoPosition, EASE_OUT (+10 more)

### Community 85 - "mountProduct"
Cohesion: 0.36
Nodes (14): el(), mountProduct(), clearInner(), done(), layout(), measureStill(), mountLive(), palette() (+6 more)

### Community 86 - "edge-glow/effect.js"
Cohesion: 0.23
Nodes (13): clearOfViolet(), crossesViolet(), mount(), neighbour(), params, tones(), uniforms(), cool() (+5 more)

### Community 87 - "product-render/auto.js"
Cohesion: 0.21
Nodes (14): apply(), ATTRS, cache, claimed, json(), mountAll(), optsOf(), placeOf() (+6 more)

### Community 88 - "frameAlong"
Cohesion: 0.17
Nodes (18): add(), axisAngle(), axisOf(), crs(), dot(), euler(), frameAlong(), fromCols() (+10 more)

### Community 89 - "withLoop"
Cohesion: 0.20
Nodes (10): init(), init(), DATA, init(), PREV, isStill(), withLoop(), init() (+2 more)

### Community 90 - "stage"
Cohesion: 0.33
Nodes (13): renderScale(), hasWebGL(), reducedMotion(), stage(), draw(), fallBack(), fit(), flatFrame() (+5 more)

### Community 91 - "build"
Cohesion: 0.26
Nodes (13): build(), checkSpec(), colorOf(), expandProps(), f(), frameView(), m3(), makeProduct() (+5 more)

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

### Community 96 - "s"
Cohesion: 0.17
Nodes (3): glslLint(), header(), s

### Community 97 - "block"
Cohesion: 0.23
Nodes (13): allow(), applyWaivers(), block(), errorReason(), guard, killTree(), readJson(), readLedger() (+5 more)

### Community 98 - "clamp"
Cohesion: 0.26
Nodes (12): clamp(), filmicInv(), filmicJs(), fromOklab(), gam22(), lin22(), drawPoster(), paintColor() (+4 more)

### Community 99 - "die"
Cohesion: 0.27
Nodes (9): CDP, die(), findChrome(), inProject(), launch(), perf(), serve(), shot() (+1 more)

### Community 100 - "staticChecks"
Cohesion: 0.20
Nodes (12): applyFlags(), codeOnly(), fileAt(), findPage(), hashOf(), isUrl(), kindArg(), kitIndex() (+4 more)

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

### Community 105 - "init"
Cohesion: 0.18
Nodes (5): init(), init(), done(), init(), POINTER_SVG

### Community 106 - "browserChecks"
Cohesion: 0.20
Nodes (11): browserChecks(), copyChecks(), errLine(), freshProfile(), inProject(), opt(), parseJson(), profileBase() (+3 more)

### Community 107 - "gradient-mesh/effect.js"
Cohesion: 0.33
Nodes (9): ADD, at(), DEAL, L(), mount(), params, sat(), tones() (+1 more)

### Community 108 - "poolCap"
Cohesion: 0.24
Nodes (7): acquire(), LiveSet, poolCap(), tpAdd(), tpHeld(), tpMax(), unwait()

### Community 109 - "_scenes/lint-glsl.mjs"
Cohesion: 0.20
Nodes (6): GLSL_PRINT, files, here, MUST_CATCH, MUST_PASS, OBJECTS

### Community 110 - "normalizePalette"
Cohesion: 0.42
Nodes (9): cssHex(), groundPalette(), hexRgb(), lightness(), mixColor(), normalizePalette(), oklab(), readPalette() (+1 more)

### Community 111 - "refsOf"
Cohesion: 0.22
Nodes (9): attrs(), cssRefs(), jsRefs(), kindOf(), local(), metas(), refsOf(), stripRef() (+1 more)

### Community 112 - "ai-input-search.tsx"
Cohesion: 0.14
Nodes (26): AI_Input_Search(), AIInputSearchProps, DEFAULT_MODELS, DEFAULT_TOOLS, DEMO_SOURCES, demoRun(), EASE_OUT, FileChip() (+18 more)

### Community 113 - "_scenes/auto.js"
Cohesion: 0.36
Nodes (7): claimed, IDS, json(), LOOPING, mountAll(), scenes, srcOf()

### Community 114 - "ref_node_url"
Cohesion: 0.19
Nodes (11): DARK, deal(), FLAT_TYPES, HERE, OWN_LOUD, random(), roleOf(), strHash() (+3 more)

### Community 116 - "dotOf"
Cohesion: 0.43
Nodes (7): activeIn(), below(), dotOf(), findProject(), lastTouch(), traceFile(), unarmedPage()

### Community 117 - "orb-sphere/effect.js"
Cohesion: 0.38
Nodes (10): clamp(), fallback(), lc(), lin(), mount(), noLavender(), params, placeOrb() (+2 more)

### Community 118 - "fluted-glass/effect.js"
Cohesion: 0.30
Nodes (10): lit(), mount(), params, tones(), uniforms(), fallbackCSS(), mount(), params (+2 more)

### Community 119 - "_print-core/auto.js"
Cohesion: 0.47
Nodes (5): claimed, json(), mountAll(), placeOf(), prints

### Community 121 - "_print-core/demo.js"
Cohesion: 0.40
Nodes (3): EFFECT_LABEL, PAPERS, EFFECTS

### Community 122 - "shaderLint"
Cohesion: 0.50
Nodes (4): glslIn(), isGLSL(), lintGLSL(), shaderLint()

### Community 141 - "ref_node_child_process"
Cohesion: 0.20
Nodes (13): checkCmd(), fetchCmd(), fileCards(), fileName(), flag(), listCmd(), loadBoxes(), loadIndex() (+5 more)

### Community 142 - "bakeDraw"
Cohesion: 0.22
Nodes (14): bakeDpr(), bakeDraw(), bakeOne(), grounds(), groundSpec(), liveOn(), mountAt(), nextBake() (+6 more)

### Community 144 - "contour-lines/effect.js"
Cohesion: 0.60
Nodes (5): fallback(), mount(), params, tones(), uniforms()

### Community 148 - "visitors/page.tsx"
Cohesion: 0.53
Nodes (4): metadata, VisitorsPage(), Now(), Section()

### Community 150 - "cn"
Cohesion: 0.19
Nodes (13): AISend(), AISendProps, AutoHeight(), DEMO_DRAFT, DEMO_TEXT, EASE_DRAWER, EASE_OUT, Field() (+5 more)

### Community 151 - "dropdown-menu.tsx"
Cohesion: 0.15
Nodes (16): ModelMenu(), ToolPill(), EffortBars(), EffortMenu(), getModelIcon(), ModelMenu(), PromoHeader(), DropdownMenu() (+8 more)

### Community 152 - "cmdShoot"
Cohesion: 0.29
Nodes (12): chrome(), cmdMake(), cmdProbe(), cmdShoot(), decodePNG(), defaultProfile(), die(), findChrome() (+4 more)

### Community 153 - "model.tsx"
Cohesion: 0.26
Nodes (9): RippleShader, RippleShaderComponent(), RippleShaderProps, Model(), setNewWave(), trackMousePos(), ModelProps, fragmentShader (+1 more)

### Community 154 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, deploy, deploy:gh-io, dev, lint, start, sync:agents

### Community 155 - "about-view.tsx"
Cohesion: 0.33
Nodes (6): AboutView(), CAPABILITIES, CheckmarkBadge(), TabId, TabItem, TABS

## Knowledge Gaps
- **1 isolated node(s):** `{ color, normalizePalette, readPalette, GLSL_LIB }`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 962 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `image-distortion/components/Model.jsx` to `posts.ts`, `desktop-canvas.tsx`, `ai-tool-calls.tsx`, `rain-glass-background.tsx`, `terminal-view.tsx`, `react`, `graveyard-view.tsx`, `package.json`, `switch-button.tsx`, `ai-input-search.tsx`, `ai-prompt.tsx`, `ai-loading.tsx`, `cn`, `dropdown-menu.tsx`, `model.tsx`, `about-view.tsx`, `cn`, `nav.tsx`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **Are the 51 inferred relationships involving `lib()` (e.g. with `arrive()` and `audit()`) actually correct?**
  _`lib()` has 51 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ color, normalizePalette, readPalette, GLSL_LIB }` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `components.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `lib()` connect `lib` to `consistency.mjs`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `shader()` (e.g. with `fx.js` and `draw()`) actually correct?**
  _`shader()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `modern-screenshot.umd.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._