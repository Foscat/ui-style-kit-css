# Changelog

## 2.9.0

- Add opt-in guided corners across all published presets. Explicit choices override hardcoded ordinary surface/control geometry while omission restores authored defaults and decorative circles remain unchanged.

All notable changes to **UI Style Kit CSS** will be documented here.

## [Unreleased]

## [2.9.1] - 2026-12-22

- Preserve paired semantic action paint across all three elevation levels, including presets whose decorative gradients covered the selected fill. Preserve authored control icon dimensions and enlarge icon-only defaults to 1.5rem, with rendered contrast and geometry regressions across the public appearance catalog. Disable preset transitions in reduced-motion mode so inherited action ink updates with the selected appearance.
- Replace inconsistent custom select symbols with shared, font-independent down indicators while preserving preset colors, native keyboard behavior, listboxes, RTL placement and forced-colors controls. Neo Noir retains its platform indicator.
- Include Layout setup in exported compositions, retain corners and scoped palette edits in the complete reference, and show palette/corner context in compact controls. Corner-only changes preserve the mounted preview and palette work, including choices made during an asynchronous mount.
- Preserve identical generated assets and documentation without rewriting them; version generated HTML before writing and keep one demo-manifest owner.
- Refresh the ESLint development dependency graph to patched cross-spawn 7.1.2 and minimatch 11.0.21.

## [2.8.0] - 2026-11-16

- Connect native Clay material paint to public RGB channels and export the actual material palette; expose primary paint without a color-mix dependency and retain 4.5:1 dark hover text contrast.
- Wrap Clay choice groups to available component width without shrinking 44px switch tracks or leaking mobile overflow.
- Preserve preview DOM, drafts, listeners, and pending save outcomes through back-forward cache navigation; retain cleanup on permanent navigation.

- Removed demo-local UI paint and typography overrides, composed responsive layouts with Layout Style CSS, and restored the public component-composition import. Canonical `usk-*` variants now carry primary actions and save feedback; studio controls reflect the selected shared palette and mode.


- Replace the repetitive public demo with Style Studio: a stable shell, isolated working examples, a focused component explorer, authored style details, and pinned two-style comparison.
- Preserve form and filter state while changing appearance; add scoped color editing, CSS/setup export, share links, request-safe loading/retry, and offline-capable generated assets.
- Retain the complete library reference fixture and its existing regressions; add studio browser coverage, scoped JavaScript lint/format checks, and generated granular jsdoc2md references.

## [2.7.5] - 2026-11-13

- Use Graphite Cyan light mode's existing dark cyan link ink for keyboard focus, correcting the low-contrast breadcrumb ring reproduced by the published SYS consumer.
- Add a focused failing-before/passing-after regression against all four neutral palette surfaces; retain focus width, geometry and existing Forest Moss behavior.

## [2.7.4] - 2026-11-13

- Give semantic breadcrumb links 44px minimum targets and remove inherited compound spacing without changing native prose lists.
- Use the existing dark green palette ink for Forest Moss light-mode focus so it remains visible on all neutral surfaces.
- Preserve semantic alert foregrounds in nested native small metadata in Minimal SaaS and Bento.
- Retain focused failing-before/passing-after browser regressions in the normal release selection.

## [2.7.3] - 2026-11-12

- Preserve semantic alert-body message ink in nested paragraphs and lists through the optional component-composition entrypoint, including Bento warnings.
- Add a palette/mode and distribution-entry regression to the existing release browser selection.

## [2.7.2] - 2026-11-10

### Fixed

- Restore native, canonical, compatibility and prefixed select indicators after semantic field background shorthands.
- Preserve the reserved indicator gutter when compact preset density rules change control padding.
- Keep Retro Glass indicators above its recessed material and retain Neo Noir's browser-owned arrow without duplicate custom paint.
- Retain existing keyboard, disabled, multiple-select and RTL behavior.

### Release tooling

- Add a manual 2.7.2-only artifact publisher requiring a verified source commit, a merged exact-head independent review, reproduced generated assets and public tarball checksum readback. It uses the existing npm package-owner credential and runs no CI or test suite.

## [2.7.1] - 2026-10-29

### Fixed

- Preserved readable hover and pressed labels across prefixed controls, semantic aliases, anchor actions, native controls, navigation, and tables.
- Prevented inline-link colors and generated alias exclusions from overriding component foreground pairs, including mixed React class models.
- Kept decorative gloss outside action label areas and paired selected fills with their proper foregrounds.
- Prevented neutral defaults from replacing outlined CTA hover fills and corrected Clay icon-button surface pairing.
- Preserved primary paint on Y2K cut CTAs and kept complete trust-seal labels inside their frame.
- Corrected Bento success and warning badge ink on translucent surfaces.

## [2.7.0] - 2026-10-29

### Added

- Published shared card and link presentation controls, neutral structural defaults, and component spacing contracts for React and plain HTML consumers.
- Added semantic component and native-control regression coverage across preset, palette, mode, and interaction states.

### Fixed

- Kept message titles in readable neutral ink, centered Paper Editorial status icons, and made Tactile status surfaces, medallions, and loading indicators legible.
- Repaired annotation contrast, text edge clearance, toast wrapping, progress alignment, radio and checkbox states, secondary and warning button differentiation, and component containment.
- Prevented legacy prefixed neutral button paint from overriding attribute-selected React variants in 17 presets.
- Updated development-only dependency resolutions for fast-uri, postcss-selector-parser, and source-map-js after the release audit.

### Changed

- Refined the demo controls and reference specimens while preserving entered values through theme and mode changes.
- Kept the demo options toolbar visible while scrolling at mobile and desktop widths, with section anchors offset below it.
- Loaded optional preset specimen JavaScript only when its preset is selected.
- Limited theme and mode changes to palette-dependent demo sections so entered values and unrelated DOM stay in place.
- Reused semantic field and select styles in the demo toolbar and removed preset-specific toolbar overrides.

## [2.6.1] - 2026-09-30

### Fixed

- Corrected the Interactive Surface and Layout Style demo links so their case-sensitive GitHub Pages paths resolve instead of returning 404 responses.
- Updated the development-only fast-uri override to 3.1.8 to clear the current URI authority and host-confusion advisories without adding runtime dependencies.

## [2.6.0] - 2026-09-28

### Added

- Added library-wide clean defaults with a 2px element spacing fallback, compact control padding floors, `.usk-flush`/`.flush`, and `.usk-underline` utilities.
- Added canonical self-contained `presets/<name>.css` exports for all 20 UI styles while retaining the combined runtime-switching bundle and existing focused aliases.

### Changed

- Made decorative underlines opt-in while preserving native edit-notation elements such as `u`, `ins`, `del`, and `s`.
- Extended preset-native paint with complete secondary, accent, and semantic foreground pairs for companion surface integrations.
- Made the Interactive Surface bridge inherit each preset's native radius so clipped and squared identities are not rounded by the integration layer.

### Fixed

- Corrected Interactive Surface reference-palette resolution so omitted `data-theme` values use each preset's native surface and foreground pairs instead of mismatched light fallbacks.
- Repaired late Bento and Clay reference colors identified by the rendered all-preset contrast audit.
- Prevented semantic checkbox, radio, and switch markup from painting a second native choice control beside its authored control surface.
- Protected current-page pagination foregrounds from broad preset anchor rules.
- Centered semantic avatar fallback content and constrained nested chip remove actions without requiring React-specific styling hooks.
- Normalized semantic SVG icon geometry through `data-ui-icon` so close marks and other reusable icons align without framework-owned CSS.
- Insets checkbox, radio, and switch surfaces; vertically centers controls; optically centers avatar initials; and keeps nested chip actions subordinate to their labels.
- Added `data-pagination-kind="page|direction"` geometry so page numbers remain slightly smaller than Previous and Next bookends.

### Tests

- Added release contracts proving every standalone preset resolves without CSS imports, scopes itself to the correct `data-ui` value, and exposes the canonical `.usk-*` component API.
- Expanded rendered contrast, component-composition, semantic-layout, and reference-palette coverage for the corrected library-owned styles.

## [2.5.0] - 2026-09-26

### Added

- Promoted 46 reusable Tier A and Tier B selectors for tabs, pagination, breadcrumb, skeleton, empty state, metric, chip, avatar, stepper, toast, popover, menu, segmented control, file upload, dropzone, and listbox patterns.
- Added semantic chip and toast variants plus explicit skeleton-shape and step-state hooks.
- Added deterministic generic-markup coverage for every promoted selector across all 20 runtime-selectable presets.

### Changed

- Extended the generated universal component foundation so each promoted semantic selector resolves through preset-native paint tokens without moving behavioral state into CSS.
- Reclassified promoted suffixes from preset-only extras into the universal class inventory while retaining existing prefixed compatibility classes.
- Aligned the current compatibility matrix with the reviewed `interactive-surface-css@1.7.3` and `layout-style-css@3.2.3` release commits.

### Fixed

- Recalibrated the pairwise identity snapshot metric to retain subtle palette differences and use viewport-specific component floors, replacing accumulating pair exceptions with one documented comparison contract.

### Tests

- Added a focused promotion contract covering manifest roles, universal source suffixes, implementation status, variants, and state hooks.
- Expanded semantic alias, fixture, and declaration-artifact checks for the 75-selector stable component API.
- Verified all approved desktop and mobile component and native-control snapshot pairs against the repaired identity contract.

## [2.4.2] - 2026-09-24

### Changed

- Aligned the local candidate matrix with `interactive-surface-css@1.7.1` and `layout-style-css@3.2.1` while retaining the published minimum support floor.
- Expanded migration guidance for preset-prefixed hooks, preset-private tokens, and legacy `variant-*` state classes without adding a public variant API.
- Restored Organic Modern's authored select indicator, preserved Y2K's indicator through its late field material, aligned Retro Glass info icons with their semantic status color, and strengthened small Art Deco copy over layered dark cards.
- Scoped Bento's retained Soft Mosaic tokens to its sheet, and restored state-specific specificity for its invalid and read-only controls.
- Capped Art Deco's 12rem action measure at the available flex width so 200% text zoom remains contained.
- Preserved distinct Y2K invalid and read-only paint for both prefixed and unclassed native fields after its late bevel reset.

### Tests

- Added focused Chromium coverage for semantic cards at 320px and 390px with native controls, long content, internally scrolling wide tables, and icon-only actions.
- Added a short-height fixture proving consumer-owned sticky positioning and internal scrolling survive the visual bundle.
- Added representative preset coverage proving icon-only actions retain neutral or subtle paint rather than inheriting primary action treatment.
- Added an exact-version coordinated-candidate preflight so unpublished local companion packages can be verified without weakening the registry-backed minimum matrix.
- Made WebKit's exhaustive Neumorphism pass use an engine-appropriate timeout and sampled Technical Blueprint connector geometry atomically to avoid cross-frame reflow noise.
- Refreshed the fixed visual baselines after the verified identity corrections and calibrated pairwise comparison floors against the closest valid preset pairs.
- Extended the visual state probes to include material-bearing pseudo-elements, covering Neo Noir's themed and pressed action faces.
- Verified the complete 4,500-case preset, theme, mode, and browser matrix with resumable one-case recovery for the Y2K state regression.

## [2.4.1] - 2026-09-20

### Added

- Added five gap-filling shared color themes—`signal-yellow`, `botanical-green`, `cobalt-electric`, `stone-graphite`, and `walnut-clay`—with complete light, dark, and contrast role sets.

### Changed

- Expanded the manifest-driven browser matrix to 20 presets × 25 themes × 3 modes × 3 engines (4,500 combinations).
- Refreshed demo search, Open Graph, Twitter, JSON-LD, sitemap, web-manifest, favicon, and social-preview metadata for the current 20-system and 25-theme inventory.

### Fixed

- Preserved vivid Signal Yellow fills while giving primary and accent text readable light-mode ink across prefixed and semantic components.
- Extended theme-owned ink selection to every light theme while keeping decorative fills vivid, and corrected demo utility surfaces and Minimal SaaS alert copy across every shared theme and mode.
- Pinned patched `colord` and `js-yaml` transitive tooling releases after the final release audit identified newly disclosed denial-of-service advisories.

## [2.4.0] - 2026-09-08

### Added

- Added native light/dark/contrast palettes for every preset when `data-theme` is omitted, while preserving explicit shared-theme precedence and the typed semantic handshake.
- Added a native-aware demo workbench with None, per-preset/mode edits, shared-theme edits, material-color inventory, scoped CSS export, and active-context reset.
- Added a unified style-specific gallery, including Industrial Utility instruments and alarm demonstration controls; full source boards remain available through `?view=reference`.
- Added validated `ui`, `personality`, `theme`, and `mode` demo query parameters and updated README/wiki guidance for native palettes and review links.
- Added a frozen native-control intent contract for every preset and complete per-preset mappings for choice, select, range, progress, meter, file, color, indicator, and scrollbar tokens.
- Added Firefox range-progress paint, distinct single/multiple select behavior, indeterminate progress treatment, and a complete native-control demo specimen.
- Added manifest-driven unit and cross-browser computed-style coverage proving all 20 presets resolve to unique native-control signatures.
- Added frozen six-axis template signatures plus pairwise identity contracts across typography, density, geometry, material, feedback, data presentation, and the 48-token native-control surface.
- Added fixed desktop and mobile component and native-control specimens for every preset, with direct pairwise visual-difference thresholds.
- Added executable six-axis reference traits that assert concrete authored CSS for every preset, plus preset-, viewport-, mode-, and pair-scoped browser cases for exact reruns.
- Added stable global UI-matrix case identifiers, 36 resumable 100-case blocks, exact-case reruns, and bounded range commands so passed coverage is not repeated during diagnosis.

### Changed

- Expanded preset identity beyond color and radius so native controls now inherit each system's typography, geometry, material, border, depth, indicator, range, progress, and loading language.
- Reworked all 20 preset systems against the 39-image v2.4.0 reference archive and retained design contracts. Each identity now reaches components, native controls, feedback, data views, and interaction states.
- Preserved theme-owned palette channels, semantic native HTML, v2 selectors and entrypoints, bridge ownership, forced-color behavior, reduced motion, and platform-owned picker/dialog boundaries.

### Fixed

- Restored the shared background token for standalone native palettes by resolving through each preset's active background.
- Prevented native `strong` and `small` text paint from replacing trust-seal foregrounds, including Tactile's dark instrument seal.
- Unified demo toolbar dropdown indicators, enlarged and strengthened Maximalist medallion artwork, centered its range thumb, matched busy indicators to its spinner, and removed the large native-form grid gap.
- Exposed actual native material variables in the color editor instead of restricting it to generic shared roles.
- Replaced stale per-style bundle-size estimates with build-measured focused preset examples.
- Corrected Organic Modern native-light label and control-edge contrast while retaining shared-theme precedence.
- Completed manifest discovery for existing Bento stage, Bauhaus alert text, Clay helper, and Tactile workspace classes; no existing classes were removed.
- Applied bounded generated-file write retries to README measurements and demo asset hashes as well as distribution CSS.
- Replaced broad `overflow-wrap: anywhere` inheritance with targeted `break-word` containment and normal word boundaries, and removed clipping from general surfaces, feature strips, and native tables while retaining deliberate progress, media, and accessibility masks.

### Security

- Updated the development-only `fast-uri` override to `3.1.6`, addressing the four URI-normalization advisories reported by the release dependency audit without adding runtime dependencies.

## [2.3.0] - 2026-08-29

### Added

- Added nine new first-class UI systems: `editorial-luxe`, `organic-modern`, `industrial-utility`, `technical-blueprint`, `art-deco`, `clay`, `data-terminal`, `paper-editorial`, and `neo-noir`, bringing the library to 20 presets.
- Added ten shared color themes—`chrome-navy`, `recycled-emerald`, `industrial-orange`, `performance-red`, `heritage-brass`, `service-blue-red`, `newsprint-crimson`, `foundry-amber`, `soft-orchid`, and `electric-noir`—with light, dark, and contrast modes, bringing the shared theme set to 20.
- Added a universal commercial/marketing component vocabulary across all 20 UI systems: service and feature cards, card media and accent edges, icon medallions, clipped and heavy-outline buttons, seal badges, feature strips/items, callout bars, eyebrow text, and media scrims.
- Added a live demo showcase and contract tests for the new cross-style component suffixes and published bundles.
- Expanded the manifest-driven browser matrix to 20 presets × 20 themes × 3 modes × 3 engines (3,600 combinations).
- Added manifest-generated shared containment and expanded-component inventories so all 20 presets stay synchronized with the public registry.
- Added distinct preset-owned loader geometry for all 20 spinner utilities and native or component busy-button indicators.
- Added a declared modern-browser support floor, exactly pinned Browserslist resolution, and a CSS Tree-backed `check:compat` release gate for every generated entrypoint.

### Changed

- Gave all 20 presets distinct CTA, card, medallion, strip, scrim, and callout identities while preserving the existing class names and theme color roles.
- Separated filled service actions from framed callout actions so `button-cut` and `button-outline-heavy` express independent, preset-coherent roles instead of sharing one generic CTA silhouette.
- Reworked the commercial and utility demo specimens to use active theme tokens, explicit utility composition, and container-aware native typography.
- Aligned ecosystem verification and documentation with `layout-style-css@3.1.0` and `interactive-surface-css@1.7.0`, including the current exported manifests and `foundation.css`.
- Expanded the commercial component documentation with composition, accessibility, and responsive-behavior guidance.
- Routed every Lightning CSS formatting and minification pass through the shared package Browserslist targets, with stable fallbacks and guarded progressive enhancements.

### Fixed

- Prevented the outer showcase grid from leaking its twelve-column rules into the nested commercial component grid.
- Kept busy indicators separated from labels and contained inside native busy buttons.
- Removed the CTA modifier specificity conflict so `button-cut` geometry can express each preset instead of falling back to a generic shape.
- Removed obsolete Layout `integrations/ui-style-kit.css` and `legacy.css` expectations from packed ecosystem verification.
- Prevented shared switch foundations from shrinking the track or applying a second thumb translation over the preset-owned checked position.
- Replaced the stretched faceted Clay CTA with a compact, softly clipped inflated pill that matches Clay controls.
- Strengthened light-mode component edges to a verified 3:1 non-text contrast minimum without changing semantic theme colors.
- Prevented editable-field background paint from leaking onto button, submit, and reset inputs when the Interactive Surface bridge adds its hook class.
- Corrected the remaining light-mode soft-surface and primary-hover contrast failures and expanded the manifest-driven audit to all 1,200 preset, theme, and mode states.
- Kept preset eyebrow and native strong-text rules from overriding the high-contrast foreground inside media-scrim captions.
- Replaced Bento's fixed six-column feature helper with intrinsic, container-aware tiles so metric labels do not collapse into narrow vertical text columns.
- Normalized semantic action inputs independently of bridge hook classes, stopped read-only field paint from overriding action controls, and kept deprecated bridge foreground/background swaps atomic so transient states remain readable.
- Restored prefixed Retro Glass `backdrop-filter` output, removed obsolete intrinsic CTA sizing diagnostics, and guarded `color-mix()`, `text-wrap`, and `forced-color-adjust` enhancements for the declared support floor.

## [2.2.0] - 2026-08-09

### Added

- Added the public 12-token shared semantic producer contract and its machine-readable manifest inventory for companion and third-party consumers.
- Implemented the manifest-backed semantic component API with 29 exact `.ui-*` selectors, context-constrained `data-ui-variant` values, and unchanged-markup runtime switching across every preset supported by that release.
- Added a persistent semantic component demo whose DOM nodes and classes remain stable through every preset switch.
- Documented native `<dialog>` as the neutral modal/dialog fallback without inventing `.ui-modal` or `.ui-dialog` selectors.

### Changed

- Clarified that generated default, visual, with-bridge, and focused entrypoints provide semantic aliases, while raw preset sources, partial extras, and deprecated structural aliases remain prefixed compatibility or advanced APIs.
- Preserved `.ui-spinner` and `.ui-tooltip` as retained hooks while generating the other 27 selectors from existing preset declarations.

## [2.1.0] - 2026-07-20

### Added

- Added visual-only full, minified, and focused preset entrypoints for applications that own their structural layout.
- Added `manifest.json` with preset entrypoints, themes, modes, composed class capabilities, deprecated structural suffixes, and native-part ownership classifications.
- Added a canonical `interactive-surface-theme.css` bridge that supplies public tokens and paint while leaving interaction mechanics to `interactive-surface-css/state-core.css`.
- Added CSS Tree AST contract coverage for generated class retention, export targets, cascade layers, and bridge ownership boundaries.
- Added exact `@axe-core/playwright` representative scans and a sharded 990-combination UI matrix across presets, themes, modes, and browser engines.
- Added manifest-backed demo control data and real `showModal()` dialog coverage for themed native backdrop behavior.

### Changed

- Rebuilt combined output around the ordered `theme_colors`, `native_elements`, `components`, `presets`, and `compat_layout` layers.
- Moved shared component foundations into `components` and isolated retained prefixed structural helpers in `compat_layout`.
- Formatted generated CSS through Lightning CSS and pinned `css-tree` exactly for deterministic AST partitioning.
- Increased native and custom checkbox/radio targets to the WCAG 2.2 24px minimum and tightened demo accessibility semantics.

### Deprecated

- Deprecated the `page`, `container`, `section`, `grid`, `stack`, `cluster`, and `split` prefixed structural suffixes for removal in v3.
- Deprecated the stateful `interactive-surface-bridge` and `with-bridge` integration paths while preserving their existing behavior.

## [2.0.4] - 2026-07-20

### Added

- Restored the exported `content-overflow.css` shared layer for standalone style imports.
- Added rendered regression coverage for long text containment and responsive orientation checks across mobile, tablet, desktop, portrait, and landscape viewports.

### Changed

- Replaced the regex minifier with exactly pinned Lightning CSS parsing while preserving generated bundle banners and entry points.
- Aligned package metadata, generated bundle banners, demo structured data, and release documentation to `2.0.4`.
- Reconnected every standalone UI preset to the shared content-overflow layer so long words, URLs, and token strings stay inside layout wrappers.

### Fixed

- Preserved descendant combinators and required whitespace around binary operators in generated `calc()` values.
- Moved `::file-selector-button` and `::backdrop` outside `:where()` arguments so Chromium accepts and applies the native rules.
- Routed Brutalism, Cyberpunk, Y2K, and Retro Glass status foregrounds through their documented `on-success`, `on-warning`, and `on-danger` tokens.

## [2.0.3] - 2026-07-11

### Added

- Added an active theme and mode token workbench to the demo for editing concrete `--usk-*-rgb` values live and copying drop-in theme override CSS.
- Added copy buttons with clipboard icons and tooltips to demo code blocks.
- Added README Mermaid diagrams for the three-library ecosystem and the shared token flow.
- Added demo resource links for GitHub, GitHub Wiki, npm, Interactive Surface CSS, and Layout Style CSS.
- Added search, social sharing, web manifest, sitemap, and structured-data metadata for the published demo.

### Changed

- Aligned package metadata for `2.0.3` after the manual `2.0.2` npm release.
- Split duplicated demo CSS and JavaScript into shared `demo/demo.css` and `demo/demo.js` entrypoint assets.
- Expanded stylelint coverage to include extracted demo CSS.
- Updated the demo HTML with static fallback content so crawlers and no-JavaScript users can read the core library description before JavaScript renders the interactive showcase.

### Removed

- Removed unused tracked image assets and stale local release/test artifacts from the repo.

## [2.0.2] - 2026-07-08

### Added

- Added the demo favicon pack, root Pages manifest wiring, and package-demo manifest wiring so release demos have consistent browser icons.

### Changed

- Clarified the UI systems wiki with the full style matrix, core class suffixes, utility tiers, generic loading and tooltip hooks, and Interactive Surface bridge hooks.
- Polished README release guidance, CDN pinning, and token-model wording for the `2.0.2` maintenance release.
- Refreshed development tooling for style linting and Playwright verification without changing the public CSS API.

### Security

- Added dependency maintenance coverage for the transitive development-only `js-yaml` advisory path used by stylelint configuration loading.

## [2.0.1] - 2026-06-22

### Added

- Added visible tooltip utilities for every UI preset through `<prefix>-tooltip`, `<prefix>-tooltip-arrow`, `.ui-tooltip`, `[role="tooltip"]`, and `[data-tooltip]`.
- Added demo coverage for tooltips, switch-style Interactive Surface bridge controls, padded table showcases, combined controls/loading/progress displays, and more useful utility samples.
- Added the exported `native-elements.css` shared fallback layer for standalone style imports.

### Changed

- Aligned package metadata, generated dist banners, and release documentation to publish from the `v2.0.1` tag after the previous release tag was retired.
- Moved concrete color scheme values into the shared `styles/theme-colors.css` layer.
- Updated all UI systems to alias shared `--usk-*` RGB roles back to their public style prefixes.
- Reduced generated bundle size by removing duplicated per-UI color scheme blocks from `dist`.
- Kept prefixed functional tokens such as `--saas-primary`, `--neo-card-bg`, and `--rg-on-primary` for component styling.
- Refactored the Interactive Surface bridge to inherit shared `--usk-*` roles, expose visible hover/active/focus state layers, and support `data-surface-level="1"`, `"2"`, and `"3"` surface depth hooks.
- Moved the bridge attach switch into the demo bridge section so the opt-in behavior is documented where it is exercised.
- Refactored native HTML fallback rules into one shared `styles/native-elements.css` layer while each preset now supplies only visual token mappings through `--usk-native-*`.
- Polished the demo component layout at desktop, tablet, and square viewports with denser controls, richer badge examples, padded native controls, and balanced showcase rows.
- Moved the demo Usage section to match the primary navigation order and tightened the mobile controls showcase into a readable single-column flow.
- Updated the Interactive Surface bridge docs to keep the bridge opt-in while `interactive-surface-css` is revised separately.

### Breaking

- Concrete scheme overrides should now target shared `--usk-*-rgb` roles instead of redefining one copy per UI prefix.
- Standalone style imports rely on `styles/theme-colors.css` and `styles/native-elements.css`; import those shared layers first if your CSS pipeline does not resolve `@import`.

## [1.2.2] - 2026-06-05

### Added

- Added package exports for the optional `interactive-surface-bridge` stylesheet.
- Added unit, lint, e2e, and dry-run pack scripts expected by CI and release workflows.

### Changed

- Added generated `with-bridge` dist CSS for consumers that want the Interactive Surface bridge in the same import.
- Aligned release metadata, package checks, and documentation for the `1.2.2` release.

## 0.2.0

### Changed

- Added cascade layer wrapping to all UI style systems so consumer CSS can override the library more predictably.
- Fixed light-mode primary button contrast for `midnight-gold` and `cyber-lime` across all UI systems.
- Added native HTML and CSS accessibility coverage to `brutalism`, `cyberpunk`, `y2k`, and `retro-glass` for parity with the newer UI systems.
- Added build, package, and contrast-check scripts.
- Expanded package exports to include both extensionless and `.css` import paths.
- Removed runtime dependencies; this is a CSS-only consumer package.

## 0.1.0

- Initial library package with 11 UI style systems, 10 shared color themes, and light/dark/contrast modes.
