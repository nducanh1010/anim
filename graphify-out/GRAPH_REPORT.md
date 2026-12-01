# Graph Report - next_anim  (2026-12-01)

## Corpus Check
- 394 files · ~1,315,869 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 100 file(s) not represented in the graph (top: .css 86, (none) 6, .avif 5)

## Summary
- 3434 nodes · 7609 edges · 160 communities (136 shown, 24 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 347 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c1632b2c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib
- shared.js
- diagram.js
- ai-prompt.tsx
- scenes/lib.js
- photo.js
- photos.mjs
- pull-hig.mjs
- consistency.mjs
- dotted-globe/effect.js
- modern-screenshot.umd.js
- fx.js
- react
- start.mjs
- copy-lint.mjs
- gate.mjs
- desktop-container.tsx
- bake.mjs
- live-accept.mjs
- moments.mjs
- live-browser.js
- duotone-grade/effect.js
- shader
- print3d.js
- perf.mjs
- handleClick
- frag
- layout.tsx
- _demo/shoot.mjs
- ui.js
- design-parser.mjs
- icons.mjs
- scripts/shoot.mjs
- live-server.mjs
- loop
- backgrounds/check.mjs
- ref_node_fs
- effects.mjs
- mountPrint
- system.js
- kit.js
- build.js
- pick.mjs
- moments/lib.js
- color
- resumeSession
- mount
- layout/check.mjs
- split-reveal/object.js
- runWidth
- components.json
- ai-tool-calls.tsx
- package.json
- rng
- motion.js
- norm
- sync-agents-skills.mjs
- impeccable-paths.mjs
- soft-light-bars/effect.js
- make-posters.mjs
- sleep
- live.mjs
- barPaletteForTheme
- posts.ts
- ai-loading.tsx
- react
- compilerOptions
- clamp
- frameAlong
- steps
- model.tsx
- deal.mjs
- readLiveServerInfo
- updateBarContent
- createLiveBrowserSessionState
- ai-send.tsx
- live-inject.mjs
- type-writer.tsx
- edge-glow/effect.js
- product-render/auto.js
- withLoop
- refreshParamsPanel
- renderAllPins
- rain-glass-background.tsx
- ai-input-search.tsx
- mountProduct
- stage
- bakeDraw
- ref_node_child_process
- body
- line-engraving/effect.js
- pick.js
- layout.js
- build
- s
- block
- dropdown-menu.tsx
- start
- die
- staticChecks
- cmdShoot
- body
- cleanup-deprecated.mjs
- critique-storage.mjs
- god-rays/effect.js
- halftone-screen/effect.js
- orb-sphere/effect.js
- ruled-grounds/effect.js
- dot-object/object.js
- product-turntable/object.js
- init
- browserChecks
- detect-csp.mjs
- gradient-mesh/effect.js
- _scenes/lint-glsl.mjs
- validate-package.py
- refsOf
- humanizer/package.json
- sendEvent
- graveyard-view.tsx
- _scenes/auto.js
- marketplace.json
- live-poll.mjs
- prism-dispersion/effect.js
- scripts
- print-globe/object.js
- dotOf
- about-view.tsx
- eslint.config.mjs
- silk-folds/effect.js
- _print-core/auto.js
- tpAdd
- contact_links
- interface
- picture-develops/moment.js
- _print-core/demo.js
- interface
- shaderLint
- photo-chapters/moment.js
- chat/fragment.js
- postcss.config.mjs
- word-highlight/moment.js
- { color, normalizePalette, readPalette, GLSL_LIB }
- spotlight-cone/effect.js

## God Nodes (most connected - your core abstractions)
1. `lib()` - 148 edges
2. `shader()` - 60 edges
3. `sel()` - 48 edges
4. `react` - 47 edges
5. `loop()` - 46 edges
6. `shown()` - 45 edges
7. `inFixed()` - 42 edges
8. `bag()` - 41 edges
9. `palette()` - 41 edges
10. `cn()` - 41 edges

## Surprising Connections (you probably didn't know these)
- `BlueprintCardProps` --references--> `ProjectBlueprint`  [EXTRACTED]
  components/os/views/terminal/blueprint-card.tsx → lib/terminal/assistant-engine.ts
- `DesktopContainerProps` --references--> `Post`  [EXTRACTED]
  components/os/desktop-container.tsx → lib/posts.ts
- `JournalViewProps` --references--> `Post`  [EXTRACTED]
  components/os/views/journal-view.tsx → lib/posts.ts
- `DesktopIconProps` --references--> `WindowId`  [EXTRACTED]
  components/os/desktop-icon.tsx → lib/os/types.ts
- `DockItemProps` --references--> `WindowId`  [EXTRACTED]
  components/os/dock.tsx → lib/os/types.ts

## Import Cycles
- None detected.

## Communities (160 total, 24 thin omitted)

### Community 0 - "lib"
Cohesion: 0.06
Nodes (135): lib(), add(), arrive(), audit(), backdrop(), barRoot(), beneath(), bordered() (+127 more)

### Community 1 - "shared.js"
Cohesion: 0.06
Nodes (92): init(), PARAMS, init(), PARAMS, DATA, FULL, init(), MONTHS (+84 more)

### Community 2 - "diagram.js"
Cohesion: 0.05
Nodes (46): api, auto(), axesOf(), CAPS, clamp(), cleanName(), Diagram, ease() (+38 more)

### Community 3 - "ai-prompt.tsx"
Cohesion: 0.13
Nodes (25): AI_Prompt(), AIPromptProps, AttachmentChip(), carryEffort(), CommandMenu(), CommandPill(), DEFAULT_COMMANDS, DEFAULT_MODELS (+17 more)

### Community 4 - "scenes/lib.js"
Cohesion: 0.08
Nodes (49): destroy(), cloudCanvas(), mount(), mount(), mount(), mount(), mount(), mount() (+41 more)

### Community 5 - "photo.js"
Cohesion: 0.05
Nodes (65): FLAT, inks(), mount(), params, mount(), params, demo(), esc() (+57 more)

### Community 6 - "photos.mjs"
Cohesion: 0.06
Nodes (69): ALIAS, argv, byId, cmdPath(), craftFits(), craftOf(), CRAFTS, credit() (+61 more)

### Community 7 - "pull-hig.mjs"
Cohesion: 0.07
Nodes (65): abstractOf(), ALL_PLATFORMS, anchorEntries(), anchorMapFor(), cellText(), collapseBlankLines(), collectReferences(), coveredPlatformsLine() (+57 more)

### Community 8 - "consistency.mjs"
Cohesion: 0.03
Nodes (58): argv, asJson, AUDIENCE, BANNED, BUSY_EDGE, BUSY_RNG, CATEGORY, CHECKS (+50 more)

### Community 9 - "dotted-globe/effect.js"
Cohesion: 0.08
Nodes (54): CITIES, earthSampler(), easeInOut(), easeOut(), fib(), hueIn(), LAKES, LAND (+46 more)

### Community 10 - "modern-screenshot.umd.js"
Cohesion: 0.09
Nodes (53): ae(), be(), bt(), Ce(), Ct(), de(), dt(), _e() (+45 more)

### Community 11 - "fx.js"
Cohesion: 0.07
Nodes (45): BASE_UNIFORMS, CALM_SPOTS, clamp(), compose(), cssToHex(), DEFAULT_PALETTE, enforceBudget(), FOCAL (+37 more)

### Community 12 - "react"
Cohesion: 0.08
Nodes (35): SearchSource, SearchTool, DraftEmail, MailView(), ActionPills(), ActionPillsProps, BlueprintCard(), BlueprintCardProps (+27 more)

### Community 13 - "start.mjs"
Cohesion: 0.05
Nodes (45): ALIAS, allTypes, args, axisOrder(), axisVal(), block(), buttonInk(), dealTypes() (+37 more)

### Community 14 - "copy-lint.mjs"
Cohesion: 0.07
Nodes (47): APART, args, attrOf(), BLOCK, brandsOf(), CAST, CAST_CO, clip() (+39 more)

### Community 15 - "gate.mjs"
Cohesion: 0.05
Nodes (37): args, base, children, dot, FAMILY, files, fp, gateDir (+29 more)

### Community 16 - "desktop-container.tsx"
Cohesion: 0.11
Nodes (32): Home(), DesktopCanvas(), DesktopCanvasProps, DesktopContainer(), DesktopContainerProps, DesktopIcon(), DesktopIconProps, Dock() (+24 more)

### Community 17 - "bake.mjs"
Cohesion: 0.07
Nodes (38): addRing(), area(), args, bb, BOX, chains(), clipLine(), clipRing() (+30 more)

### Community 18 - "live-accept.mjs"
Cohesion: 0.10
Nodes (38): hasGeneratedHeader(), HEADER_MARKERS, isGeneratedFile(), isGitIgnored(), acceptCli(), argVal(), deindentContent(), detectCommentSyntax() (+30 more)

### Community 19 - "moments.mjs"
Cohesion: 0.09
Nodes (35): auditPage(), buildIndex(), cmdCheck(), cmdGallery(), cmdList(), cmdPick(), cmdServe(), cmdSheet() (+27 more)

### Community 20 - "live-browser.js"
Cohesion: 0.11
Nodes (36): buildCollapsible(), buildColorModels(), buildListHtml(), buildRadiiModels(), buildTypographyModels(), copyToClipboard(), cssSafe(), escapeHtml() (+28 more)

### Community 21 - "duotone-grade/effect.js"
Cohesion: 0.13
Nodes (36): calmMax(), clamp01(), coverScale(), finish(), guard(), hueDist(), isMuddy(), isViolet() (+28 more)

### Community 22 - "shader"
Cohesion: 0.14
Nodes (26): mount(), params, tones(), uniforms(), violet(), lit(), mount(), params (+18 more)

### Community 23 - "print3d.js"
Cohesion: 0.08
Nodes (27): atlas, CELL, colMajor(), COMMON_PARAMS, config, cross(), DEFAULT_PALETTE, definePrint() (+19 more)

### Community 24 - "perf.mjs"
Cohesion: 0.08
Nodes (31): analyse(), args, B, child, count(), cpuSnap(), die(), exited (+23 more)

### Community 25 - "handleClick"
Cohesion: 0.13
Nodes (35): cleanup(), clearAnnotations(), clearScrollY(), clearSession(), closeTunePopover(), connectSSE(), desc(), scheduleAcceptCleanup() (+27 more)

### Community 26 - "frag"
Cohesion: 0.11
Nodes (29): at(), L(), mount(), params, tones(), uniforms(), mount(), params (+21 more)

### Community 27 - "layout.tsx"
Cohesion: 0.08
Nodes (19): dnCursive, geist, metadata, RootLayout(), themeScript, metadata, VisitorsPage(), Footer() (+11 more)

### Community 28 - "_demo/shoot.mjs"
Cohesion: 0.13
Nodes (19): argv, buildIndex(), COSTS, DIR, encodePNG(), FITS, fwd(), hasScenes() (+11 more)

### Community 29 - "ui.js"
Cohesion: 0.09
Nodes (30): addPause(), AGAIN, bakeQueue, BASE, boxes, boxOf(), cache, css (+22 more)

### Community 30 - "design-parser.mjs"
Cohesion: 0.16
Nodes (31): buildColor(), CANONICAL_SECTIONS, collectBullets(), collectColorValues(), collectParagraphs(), detectFormat(), extractColors(), extractComponents() (+23 more)

### Community 31 - "icons.mjs"
Cohesion: 0.09
Nodes (41): ALIAS, argv, CACHE, clean(), colours(), contentBox(), fetchCached(), findCmd() (+33 more)

### Community 32 - "scripts/shoot.mjs"
Cohesion: 0.09
Nodes (22): tilesMod, args, call(), child, defaultProfile(), guard, HEIGHTS, jumpTo() (+14 more)

### Community 33 - "live-server.mjs"
Cohesion: 0.10
Nodes (29): getDesignSidecarPath(), removeLiveServerInfo(), acknowledgePendingEvent(), annotRoot, args, broadcast(), CONTEXT_DIR, createRequestHandler() (+21 more)

### Community 34 - "loop"
Cohesion: 0.10
Nodes (17): init(), init(), init(), init(), init(), init(), secs(), init() (+9 more)

### Community 35 - "backgrounds/check.mjs"
Cohesion: 0.08
Nodes (21): allIds, args, boxIds, by, child, defaultProfile(), fails, guard (+13 more)

### Community 36 - "ref_node_fs"
Cohesion: 0.09
Nodes (19): files, here, glslProblems(), fragments, index, LAST, names, ORDER (+11 more)

### Community 37 - "effects.mjs"
Cohesion: 0.10
Nodes (26): args, buildIndex(), checkFilters(), commands, ENUMS, FX, gallery(), INDEX (+18 more)

### Community 38 - "mountPrint"
Cohesion: 0.14
Nodes (25): ease(), glyphAtlas(), hexRgb(), injectStyles(), isDarkPaper(), monoFamily(), mountPrint(), adapt() (+17 more)

### Community 39 - "system.js"
Cohesion: 0.14
Nodes (26): actionbar(), DAY_NAMES, DAYS, daySet(), faq(), forms(), glowOnHover(), GROUNDS (+18 more)

### Community 40 - "kit.js"
Cohesion: 0.10
Nodes (22): creditsLine(), demo(), esc(), PALETTES, baseURI(), config, credit(), creditEntry() (+14 more)

### Community 41 - "build.js"
Cohesion: 0.09
Nodes (22): AXES, BUILTIN, FILL, FINISH, hexRgb(), I3, knownKind, LENGTH_ARRAYS (+14 more)

### Community 42 - "pick.mjs"
Cohesion: 0.19
Nodes (11): DARK, deal(), FLAT_TYPES, HERE, OWN_LOUD, random(), roleOf(), strHash() (+3 more)

### Community 43 - "moments/lib.js"
Cohesion: 0.11
Nodes (14): clamp(), ease, phone(), reduced(), scrub(), still(), stillWhy(), BASE (+6 more)

### Community 44 - "color"
Cohesion: 0.14
Nodes (29): fallback(), mount(), params, tones(), uniforms(), normalizePalette(), paletteKind(), makeLayer() (+21 more)

### Community 45 - "resumeSession"
Cohesion: 0.14
Nodes (23): checkpointPayload(), clearHandled(), compileShader(), cycleVariant(), extractContext(), handleGo(), hideShaderOverlay(), id8() (+15 more)

### Community 46 - "mount"
Cohesion: 0.25
Nodes (14): makeGL(), mount(), applyMask(), ctxLine(), draw(), dropSurface(), fit(), glFlush() (+6 more)

### Community 47 - "layout/check.mjs"
Cohesion: 0.09
Nodes (19): args, child, chrome, defaultProfile(), guard, here, { heroes }, kill() (+11 more)

### Community 48 - "split-reveal/object.js"
Cohesion: 0.28
Nodes (19): DEFAULT_SEQUENCE, mount(), DEFAULT_PHOTO, mount(), mount(), clamp(), cover(), fallbackImage() (+11 more)

### Community 49 - "runWidth"
Cohesion: 0.12
Nodes (23): auditFindings(), bySev(), clean(), clusterLooks(), extrasFindings(), groupLike(), groupSame(), invertedLook() (+15 more)

### Community 50 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 51 - "ai-tool-calls.tsx"
Cohesion: 0.18
Nodes (22): AIToolCalls(), AIToolCallsProps, CallRow(), DEMO_CALLS, EASE_OUT, ended(), failed(), iconFor() (+14 more)

### Community 52 - "package.json"
Cohesion: 0.04
Nodes (68): Button(), buttonVariants, PublicPhotoResult, unsplash, dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, clsx@^2.1.1 (+60 more)

### Community 53 - "rng"
Cohesion: 0.11
Nodes (29): BAYER4, fallbackCSS(), hash2(), makeNoise(), mountAscii(), buildAtlas(), draw(), layout() (+21 more)

### Community 54 - "motion.js"
Cohesion: 0.19
Nodes (19): boxOf(), counts(), enter(), enterSteps(), fontsIn(), hostOf(), init(), jump() (+11 more)

### Community 55 - "norm"
Cohesion: 0.14
Nodes (19): addressMod, areaMod, basicsMod, CDP, copyChecks(), copyTerms(), holds(), holdsAny() (+11 more)

### Community 56 - "sync-agents-skills.mjs"
Cohesion: 0.13
Nodes (21): AGENTS_DIR, buildPlaceholders(), CLAUDE_DIR, DRY_RUN, DST_RULES, DST_SKILLS, ensureDir(), loadCommandNames() (+13 more)

### Community 57 - "impeccable-paths.mjs"
Cohesion: 0.19
Nodes (15): CRITIQUE_DIR, firstExisting(), getDesignSidecarCandidates(), getImpeccableDir(), getLegacyLiveConfigPath(), getLiveAnnotationsDir(), getLiveConfigPath(), getLiveDir() (+7 more)

### Community 58 - "soft-light-bars/effect.js"
Cohesion: 0.24
Nodes (19): alpha(), banned(), blendsClean(), companion(), darkLight(), fallback(), guard(), hueGap() (+11 more)

### Community 59 - "make-posters.mjs"
Cohesion: 0.11
Nodes (14): args, child, guard, here, kill(), MIME, opt(), portFile (+6 more)

### Community 60 - "sleep"
Cohesion: 0.22
Nodes (14): cropTo(), deadIoPass(), glFallbackPass(), hiddenNow(), hiddenWalk(), lose(), narrowPass(), reducedPass() (+6 more)

### Community 61 - "live.mjs"
Cohesion: 0.20
Nodes (16): __dirname, ensureServerRunning(), globToRegex(), liveCli(), runScript(), safeParse(), scanForDrift(), cli() (+8 more)

### Community 62 - "barPaletteForTheme"
Cohesion: 0.18
Nodes (17): barPaletteForTheme(), buildDesignHeader(), defangOutsideHandlers(), designPanelCss(), detectPageTheme(), fetchDesignSystem(), initActionPicker(), initBar() (+9 more)

### Community 63 - "posts.ts"
Cohesion: 0.13
Nodes (22): BlogIndex(), metadata, formatDate(), generateMetadata(), generateStaticParams(), Params, PostPage(), PostBody() (+14 more)

### Community 64 - "ai-loading.tsx"
Cohesion: 0.16
Nodes (18): advanceDemo(), AgentStep, AgentStepStatus, AILoadingState(), AILoadingStateProps, DEMO_STEPS, DemoPosition, EASE_OUT (+10 more)

### Community 65 - "react"
Cohesion: 0.08
Nodes (26): ANIMATED_PROPS, ensureRevealStyle(), morph(), prefersReducedMotion(), RAY_ANGLES, RAYS, revealFrom(), SIZES (+18 more)

### Community 66 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 67 - "clamp"
Cohesion: 0.21
Nodes (18): clamp(), cssHex(), filmicInv(), filmicJs(), fromOklab(), gam22(), groundPalette(), lightness() (+10 more)

### Community 68 - "frameAlong"
Cohesion: 0.17
Nodes (18): add(), axisAngle(), axisOf(), crs(), dot(), euler(), frameAlong(), fromCols() (+10 more)

### Community 69 - "steps"
Cohesion: 0.11
Nodes (17): runs-on, steps, jobs, check, name, on, pull_request, push (+9 more)

### Community 70 - "model.tsx"
Cohesion: 0.22
Nodes (11): RippleShader, RippleShaderComponent(), RippleShaderProps, Model(), setNewWave(), trackMousePos(), ModelProps, fragmentShader (+3 more)

### Community 71 - "deal.mjs"
Cohesion: 0.15
Nodes (16): args, darkIds(), dealOnce(), draw(), fits(), HAS, here, hero (+8 more)

### Community 72 - "readLiveServerInfo"
Cohesion: 0.12
Nodes (24): getLegacyLiveServerPath(), getLegacyLiveSessionsDir(), readLiveServerInfo(), completeCli(), completeThroughServer(), parseArgs(), readServerInfo(), parseArgs() (+16 more)

### Community 73 - "updateBarContent"
Cohesion: 0.22
Nodes (17): actionLabel(), buildConfigureRow(), buildConfirmedRow(), buildCyclingRow(), buildDots(), buildGeneratingRow(), buildSavingRow(), el() (+9 more)

### Community 74 - "createLiveBrowserSessionState"
Cohesion: 0.20
Nodes (14): createLiveBrowserSessionState(), clearHandled(), clearScrollY(), clearSession(), isHandled(), loadSession(), markHandled(), nextCheckpointRevision() (+6 more)

### Community 75 - "ai-send.tsx"
Cohesion: 0.19
Nodes (13): AISend(), AISendProps, AutoHeight(), DEMO_DRAFT, DEMO_TEXT, EASE_DRAWER, EASE_OUT, Field() (+5 more)

### Community 76 - "live-inject.mjs"
Cohesion: 0.21
Nodes (17): appendOriginToDirective(), buildTagBlock(), commentClose(), commentOpen(), CONFIG_PATH, __dirname, findCspMetaTags(), getAttr() (+9 more)

### Community 77 - "type-writer.tsx"
Cohesion: 0.17
Nodes (15): Caret(), createRandom(), DEFAULT_SEQUENCES, getTypingDelay(), KEY_ROWS, neighbours(), Position, Screen (+7 more)

### Community 78 - "edge-glow/effect.js"
Cohesion: 0.46
Nodes (7): clearOfViolet(), crossesViolet(), mount(), neighbour(), params, tones(), uniforms()

### Community 79 - "product-render/auto.js"
Cohesion: 0.21
Nodes (14): apply(), ATTRS, cache, claimed, json(), mountAll(), optsOf(), placeOf() (+6 more)

### Community 80 - "withLoop"
Cohesion: 0.20
Nodes (10): init(), init(), DATA, init(), PREV, isStill(), withLoop(), init() (+2 more)

### Community 81 - "refreshParamsPanel"
Cohesion: 0.22
Nodes (15): applyParamDefaults(), applyParamValue(), buildParamsPanel(), closedClipPath(), formatRangeValue(), getVisibleVariantEl(), hideParamsPanel(), openTunePopover() (+7 more)

### Community 82 - "renderAllPins"
Cohesion: 0.24
Nodes (15): beginEditPin(), buildAnnotationsForCapture(), buildPinElement(), cancelEditingPin(), finalizeEditingPin(), initAnnotOverlay(), localCoords(), onAnnotDown() (+7 more)

### Community 83 - "rain-glass-background.tsx"
Cohesion: 0.22
Nodes (13): compile(), createPane(), Drop, dropSprite(), paintWater(), Pane, rainDrop(), RainGlassBackground() (+5 more)

### Community 84 - "ai-input-search.tsx"
Cohesion: 0.14
Nodes (26): AI_Input_Search(), AIInputSearchProps, DEFAULT_MODELS, DEFAULT_TOOLS, DEMO_SOURCES, demoRun(), EASE_OUT, FileChip() (+18 more)

### Community 85 - "mountProduct"
Cohesion: 0.36
Nodes (14): el(), mountProduct(), clearInner(), done(), layout(), measureStill(), mountLive(), palette() (+6 more)

### Community 86 - "stage"
Cohesion: 0.33
Nodes (13): renderScale(), hasWebGL(), reducedMotion(), stage(), draw(), fallBack(), fit(), flatFrame() (+5 more)

### Community 87 - "bakeDraw"
Cohesion: 0.22
Nodes (14): bakeDpr(), bakeDraw(), bakeOne(), grounds(), groundSpec(), liveOn(), mountAt(), nextBake() (+6 more)

### Community 88 - "ref_node_child_process"
Cohesion: 0.20
Nodes (13): checkCmd(), fetchCmd(), fileCards(), fileName(), flag(), listCmd(), loadBoxes(), loadIndex() (+5 more)

### Community 89 - "body"
Cohesion: 0.14
Nodes (13): description, label, options, placeholder, body, attributes, id, type (+5 more)

### Community 90 - "line-engraving/effect.js"
Cohesion: 0.32
Nodes (12): resolveParams(), clamp(), f1(), fallback(), holdStill(), inkOf(), layout(), lin() (+4 more)

### Community 91 - "pick.js"
Cohesion: 0.28
Nodes (12): clashes(), dealable(), filterEffects(), fitsKind(), kindOf(), KINDS, parseSlot(), pick() (+4 more)

### Community 92 - "layout.js"
Cohesion: 0.37
Nodes (12): collage(), film(), init(), letters(), liveWord(), lockLines(), other(), phone() (+4 more)

### Community 93 - "build"
Cohesion: 0.26
Nodes (13): build(), checkSpec(), colorOf(), expandProps(), f(), frameView(), m3(), makeProduct() (+5 more)

### Community 94 - "s"
Cohesion: 0.17
Nodes (3): glslLint(), header(), s

### Community 95 - "block"
Cohesion: 0.23
Nodes (13): allow(), applyWaivers(), block(), errorReason(), guard, killTree(), readJson(), readLedger() (+5 more)

### Community 96 - "dropdown-menu.tsx"
Cohesion: 0.17
Nodes (14): ModelMenu(), ToolPill(), EffortBars(), EffortMenu(), ModelMenu(), DropdownMenu(), DropdownMenuCheckboxItem(), DropdownMenuContent() (+6 more)

### Community 97 - "start"
Cohesion: 0.29
Nodes (12): acquire(), finishProgram(), onLost(), showFallback(), start(), stop(), sync(), poolCap() (+4 more)

### Community 98 - "die"
Cohesion: 0.27
Nodes (9): CDP, die(), findChrome(), inProject(), launch(), perf(), serve(), shot() (+1 more)

### Community 99 - "staticChecks"
Cohesion: 0.20
Nodes (12): applyFlags(), codeOnly(), fileAt(), findPage(), hashOf(), isUrl(), kindArg(), kitIndex() (+4 more)

### Community 100 - "cmdShoot"
Cohesion: 0.29
Nodes (12): chrome(), cmdMake(), cmdProbe(), cmdShoot(), decodePNG(), defaultProfile(), die(), findChrome() (+4 more)

### Community 101 - "body"
Cohesion: 0.17
Nodes (11): description, label, body, attributes, id, type, validations, description (+3 more)

### Community 102 - "cleanup-deprecated.mjs"
Cohesion: 0.30
Nodes (11): buildTargetNames(), cleanSkillsLock(), cleanup(), DEPRECATED_NAMES, findProjectRoot(), findSkillsDirs(), HARNESS_DIRS, isImpeccableSkill() (+3 more)

### Community 103 - "critique-storage.mjs"
Cohesion: 0.36
Nodes (11): kebab(), listSnapshotsForSlug(), main(), nowFilenameStamp(), parseFrontmatter(), readLatestSnapshot(), readTrend(), serializeFrontmatter() (+3 more)

### Community 104 - "god-rays/effect.js"
Cohesion: 0.50
Nodes (7): aim(), fits(), mount(), params, tones(), uniforms(), warm()

### Community 105 - "halftone-screen/effect.js"
Cohesion: 0.38
Nodes (10): clamp(), f1(), fallback(), inks(), layout(), lin(), mount(), params (+2 more)

### Community 106 - "orb-sphere/effect.js"
Cohesion: 0.38
Nodes (10): clamp(), fallback(), lc(), lin(), mount(), noLavender(), params, placeOrb() (+2 more)

### Community 107 - "ruled-grounds/effect.js"
Cohesion: 0.38
Nodes (10): clean(), fallback(), geometry(), inBand(), lightAt(), mount(), params, step() (+2 more)

### Community 108 - "dot-object/object.js"
Cohesion: 0.27
Nodes (10): cutOut(), DEFAULT_PHOTO, lin(), LUT, mount(), build(), upload(), oklab() (+2 more)

### Community 109 - "product-turntable/object.js"
Cohesion: 0.24
Nodes (10): CAM, cross(), dot(), fitCamera(), FORMS, LABELS, NAMES, norm() (+2 more)

### Community 110 - "init"
Cohesion: 0.18
Nodes (5): init(), init(), done(), init(), POINTER_SVG

### Community 111 - "browserChecks"
Cohesion: 0.20
Nodes (11): browserChecks(), copyChecks(), errLine(), freshProfile(), inProject(), opt(), parseJson(), profileBase() (+3 more)

### Community 112 - "detect-csp.mjs"
Cohesion: 0.20
Nodes (10): detectCsp(), INLINE_HEADER_SIGNALS, LAYOUT_EXTS, MONOREPO_HELPER_SIGNALS, NUXT_ROUTE_RULES_SIGNALS, NUXT_SECURITY_SIGNALS, SCAN_EXTS, SKIP_DIRS (+2 more)

### Community 113 - "gradient-mesh/effect.js"
Cohesion: 0.33
Nodes (9): ADD, at(), DEAL, L(), mount(), params, sat(), tones() (+1 more)

### Community 114 - "_scenes/lint-glsl.mjs"
Cohesion: 0.20
Nodes (6): GLSL_PRINT, files, here, MUST_CATCH, MUST_PASS, OBJECTS

### Community 116 - "refsOf"
Cohesion: 0.22
Nodes (9): attrs(), cssRefs(), jsRefs(), kindOf(), local(), metas(), refsOf(), stripRef() (+1 more)

### Community 117 - "humanizer/package.json"
Cohesion: 0.22
Nodes (8): description, keywords, license, name, pi, skills, private, repository

### Community 118 - "sendEvent"
Cohesion: 0.22
Nodes (8): bufferToBase64(), captureAndEmit(), captureElementToBlob(), collectFontCssText(), inlineFontUrls(), loadModernScreenshot(), maybePrefetchPage(), sendEvent()

### Community 119 - "graveyard-view.tsx"
Cohesion: 0.29
Nodes (7): GlitchText(), GlitchTextProps, SpoilerText(), SpoilerTextProps, GraveyardView(), GRAVEYARD_PROJECTS, GraveyardProject

### Community 121 - "_scenes/auto.js"
Cohesion: 0.36
Nodes (7): claimed, IDS, json(), LOOPING, mountAll(), scenes, srcOf()

### Community 122 - "marketplace.json"
Cohesion: 0.25
Nodes (7): description, name, owner, name, url, plugins, $schema

### Community 123 - "live-poll.mjs"
Cohesion: 0.50
Nodes (6): completionAckForAcceptResult(), completionTypeForAcceptResult(), buildPollReplyPayload(), pollCli(), postReply(), readServerInfo()

### Community 124 - "prism-dispersion/effect.js"
Cohesion: 0.50
Nodes (7): hd(), layout(), mount(), params, spectrumCentre(), tones(), uniforms()

### Community 125 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, deploy, deploy:gh-io, dev, lint, start, sync:agents

### Community 127 - "dotOf"
Cohesion: 0.43
Nodes (7): activeIn(), below(), dotOf(), findProject(), lastTouch(), traceFile(), unarmedPage()

### Community 128 - "about-view.tsx"
Cohesion: 0.33
Nodes (6): AboutView(), CAPABILITIES, CheckmarkBadge(), TabId, TabItem, TABS

### Community 129 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (6): compat, __dirname, eslintConfig, __filename, @eslint/eslintrc@^3, @eslint/eslintrc

### Community 130 - "silk-folds/effect.js"
Cohesion: 0.52
Nodes (6): cool(), mount(), params, sheenTurn(), tones(), uniforms()

### Community 131 - "_print-core/auto.js"
Cohesion: 0.47
Nodes (5): claimed, json(), mountAll(), placeOf(), prints

### Community 132 - "tpAdd"
Cohesion: 0.47
Nodes (3): LiveSet, tpAdd(), tpHeld()

### Community 133 - "contact_links"
Cohesion: 0.33
Nodes (5): blank_issues_enabled, contact_links, about, name, url

### Community 134 - "interface"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 138 - "_print-core/demo.js"
Cohesion: 0.40
Nodes (3): EFFECT_LABEL, PAPERS, EFFECTS

### Community 139 - "interface"
Cohesion: 0.40
Nodes (4): interface, default_prompt, display_name, short_description

### Community 140 - "shaderLint"
Cohesion: 0.50
Nodes (4): glslIn(), isGLSL(), lintGLSL(), shaderLint()

### Community 162 - "spotlight-cone/effect.js"
Cohesion: 0.67
Nodes (5): mount(), params, poolX(), tones(), uniforms()

## Knowledge Gaps
- **1 isolated node(s):** `{ color, normalizePalette, readPalette, GLSL_LIB }`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1004 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `lib()` connect `lib` to `consistency.mjs`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Are the 51 inferred relationships involving `lib()` (e.g. with `arrive()` and `audit()`) actually correct?**
  _`lib()` has 51 INFERRED edges - model-reasoned connections that need verification._
- **What connects `{ color, normalizePalette, readPalette, GLSL_LIB }` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `lib` be split into smaller, more focused modules?**
  _Cohesion score 0.05791505791505792 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ai-loading.tsx`, `about-view.tsx`, `dropdown-menu.tsx`, `ai-prompt.tsx`, `model.tsx`, `ai-send.tsx`, `react`, `type-writer.tsx`, `desktop-container.tsx`, `ai-tool-calls.tsx`, `ai-input-search.tsx`, `rain-glass-background.tsx`, `package.json`, `graveyard-view.tsx`, `layout.tsx`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `shader()` (e.g. with `fx.js` and `draw()`) actually correct?**
  _`shader()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `shared.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05884179475236764 - nodes in this community are weakly interconnected._