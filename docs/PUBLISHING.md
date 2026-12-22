# Publishing

## 2.9.1 action accessibility patch

Complete the local release gate, merge the reviewed release branch into main and create the matching `v2.9.1` GitHub release through the normal version-alignment and npm publication workflows. See [the 2.9.1 release notes](RELEASE-2.9.1.md). The fixed-version historical publishers remain bound to their original artifacts.

## 2.9.0 guided corners artifact

The fixed-version `.github/workflows/publish-guided-corners.yml` workflow publishes only the independently reviewed 2.9.0 package artifact. Use its continuation path to verify the retained artifact and complete public readback or release creation without republishing. See [the 2.9.0 release notes](RELEASE-2.9.0.md).

Continuation verifies GitHub REST run metadata, the retained checksum receipt and every existing release asset. Matching uploaded assets are reused unchanged; missing assets are uploaded without replacement. An empty `starter` placeholder from a failed upload is the only removable retry state. Populated, duplicate, foreign or mismatched assets stop completion. Review, signing and public-byte verification remain required.

The pinned download action selects the one validated immutable artifact ID and restores its contents directly at the verifier working directory. This avoids its default named subfolder while retaining producer, receipt and public-byte checks. This controller correction changes no already published package bytes.

## 2.8.0 Style Studio release

Publish the reviewed Style Studio and library refinements through the normal local release gate, main merge, signed version tag, Release Version Alignment, and protected npm workflow. See [the 2.8.0 release notes](RELEASE-2.8.0.md).

## 2.7.5 Graphite Cyan focus correction

Follow the existing local `release:verify`, reviewed source on main, signed version tag, Release Version Alignment and protected npm publisher sequence below. All historical releases remain immutable. See [the focused 2.7.5 release notes](RELEASE-2.7.5.md).

## 2.7.4 accessibility patch

Use the existing reviewed source, signed tag and protected npm release workflow for this patch. The historical `publish-select-patch.yml` controller is restricted to 2.7.2 and must not be dispatched for 2.7.4. Complete local release verification, align generated artifacts and inspect the exact source before opening the release PR. Review, package-owner credentials, immutable identities and anonymous public-byte readback remain required. SYS may consume only the resulting published artifact. See [the 2.7.4 release notes](RELEASE-2.7.4.md).

## 2.8.0 release workflow

This guide prepares version `2.8.0`. [Release preparation notes](RELEASE-2.8.0.md)
record the current local scope and gates; existing visual-QA documents are historical
evidence, not proof that subsequent edits passed browser validation. The 2.8.0
changelog entry must carry the approved publication date before tagging.

Update the tracked `wiki/` sources with the README and docs. Publishing those pages
to GitHub Wiki is a separate handoff, not a side effect of the CSS build. The studio now has a repository-owned jsdoc2md generator: run `npm run docs` and
`npm run docs:check` before committing or pushing JavaScript changes. The package
remains CSS-only at runtime. The build owns generated CSS, studio entrypoints and
bundles, manifests, icons, README size measurements, and demo asset hashes.

Prepare `ui-style-kit-css@2.8.0` on its release branch, open a pull request against `main`, and merge only after the fast automated gate is green and any requested manual demo review is complete. The aligned companion releases are `layout-style-css@3.2.3` and `interactive-surface-css@1.7.3`.

Do not push `v2.8.0` before the reviewed release commit is on `main`. A pushed version tag runs Release Version Alignment, which validates the tag/package/changelog contract and creates the GitHub Release; publishing that release triggers the protected npm workflow.

Release Version Alignment owns the fast automated release gate: lint, build, unit checks, the tagged Chromium release-smoke Playwright suite, and packed ecosystem preflight with `--skip-clean-install`. The visual-baseline suite, full UI matrix, and clean-install ecosystem matrix are manual escalation tools, not default push or publish blockers. The protected npm workflow intentionally does not rerun browser gates; it revalidates the immutable tag, package contracts, browser-free compatibility checks, companion commit reachability, the explicit release preflight with `--skip-clean-install`, npm token presence, npm owner authorization, and registry state before publishing.

## Dry run

```bash
npm run release:verify
```

`npm run release:verify` is the non-publishing default release gate. It runs `npm run check`, the curated `npm run test:e2e` Chromium release smoke suite, the explicit UI-candidate release preflight with `--skip-clean-install`, `npm audit --audit-level=moderate`, and `npm run pack:dry-run`.

`npm run release:verify:full` preserves the exhaustive historical gate for deliberate manual use. It runs `npm run check`, `npm run test:e2e:full`, `npm run test:axe:full`, `npm run test:visual:full`, the 36-block `npm run test:matrix` sequence, the full explicit UI-candidate release preflight, `npm audit --audit-level=moderate`, and `npm run pack:dry-run`.

Manual release review should open the checked-in demo, exercise the changed presets and responsive widths, and run `npm run test:visual:full` only when a visual-baseline audit is explicitly requested. The default PR, tag, and npm publish gates do not run the historical visual-baseline stack.

The local UI matrix stops after the first failing 100-case block. Every case has a stable global number, so diagnose each failure with `npm run test:matrix:case -- --case N`. The rest of that block has already completed; after its targeted failures pass, continue at the next untested block with `npm run test:matrix -- --from-block B`. Already green blocks do not run again. `npm run test:matrix:block -- --block B` and `npm run test:matrix:range -- --from N --to M` provide bounded alternatives. `test:matrix:raw` is reserved for the manual sharded automation workflow.

`npm run release:preflight` validates the shared manifests and compatibility contract, queries npm for every exact minimum/current version, resolves every export from the candidate tarball, checks maintained documentation against installed packages, and can run the current/minimum clean-install browser matrix when `--skip-clean-install` is omitted. The release verification scripts pass `--candidate-package ui-style-kit-css --companion-candidate-root ../Layout-Style-CSS --companion-candidate-root ../Interactive-Surface-CSS`. Those explicit roots exempt only local packages whose name and version exactly match the exact versions in the current compatibility matrix; minimum versions remain registry-backed. Omitting the companion flags preserves the registry-only default, and a mismatched or duplicate local candidate fails closed. The gate performs no publish, tag, release, or deployment mutation and is therefore safe to execute on pull requests.

`npm run check` rebuilds dist CSS, runs stylelint, executes package and API contracts, validates all theme/mode contrast pairs, enforces the Browserslist compatibility contract through `check:compat`, verifies CSS ownership, and confirms package metadata. Default browser gates cover the release-smoke Playwright set; visual-baseline and full matrix checks are explicit manual gates. `npm run check:ecosystem:packs` remains the full standalone, pairwise, and all-three packed package compatibility proof for canonical visual/theme/state/layout imports and deprecated bridge imports in both supported matrices. `npm run pack:dry-run` shows the exact files that would publish without re-entering `prepack`.

`npm run check:ecosystem:current` packs this repository and the sibling `../Layout-Style-CSS` and `../Interactive-Surface-CSS` checkouts. It extracts imports from the explicitly maintained current documentation in all three repositories and resolves every documented specifier from the installed tarballs. Deprecated UI bridge guides are validated as a separate supported-compatibility class; changelogs and Layout migration guides are reviewed historical material rather than current setup. Use `-- --ui-spec <specifier>`, `-- --layout-repo <path>`, `-- --layout-spec <specifier>`, `-- --interactive-spec <specifier>`, `-- --interactive-repo <path>`, `-- --layout-docs-repo <path>`, or `-- --interactive-docs-repo <path>` when validating different package or documentation sources.

`npm run check:ecosystem:minimum` downloads and repacks the declared minimum published runtime versions: `ui-style-kit-css@2.1.0`, `interactive-surface-css@1.5.0`, and `layout-style-css@3.0.0`. Those tarballs predate the additive shared-manifest policy introduced on the coordinated branches, so the minimum matrix validates their exact installed versions and published CSS entry points; current packed heads retain the stricter manifest-schema and current-documentation checks. `npm run check:ecosystem:packs` runs current first and minimum second.

The current matrix checks the candidate UI tarball with `interactive-surface-css@1.7.3` and `layout-style-css@3.2.3`. The minimum published matrix remains `ui-style-kit-css@2.1.0`, `interactive-surface-css@1.5.0`, and `layout-style-css@3.0.0`.

Both matrices install fresh tarball consumers for UI only, Interaction only, Layout only, every pair, and all three. Chromium then checks selected theme paint, native and prefixed components, interaction focus/disabled/loading/selected/persistent states, Layout wrappers/primitives/recipes/personalities, console cleanliness, and an empty external-request log. Three text-free baselines under `tests/snapshots/clean-install/` cover the highest-risk integrated combinations.

Snapshot verification decodes PNG pixels, requires exact dimensions, ignores pixelmatch-classified antialias noise, uses a `0.1` color threshold, and permits at most `0.25%` differing pixels. The committed fixtures render at 720-721 by 261 pixels and therefore allow 469-470 changed pixels while rejecting the tested 42% meaningful change. A mismatch retains both `SCENARIO-actual.png` and `SCENARIO-diff.png` in the reported safe temporary directory. CI only validates committed baselines and never passes the generation flag. To intentionally refresh them locally, run the current checker with `--update-snapshots`, inspect all three images, and rerun without that flag.

The PR integration and npm-publish workflows read the companion repository and immutable revision pins from `ecosystem-compatibility.json`, then pack those coordinated reviewed artifacts. The current values identify the reviewed Interactive 1.7.3 and Layout 3.2.3 release commits. Do not replace them with dirty working-tree SHAs or mutable branches.

Use this exact bootstrap and merge sequence:

1. Create and review stable Interactive Surface CSS and Layout Style CSS candidate commits.
2. Update and review the final UI companion pins against those immutable candidate commits, then verify both objects are remotely reachable.
3. Push the final UI branch, rerun its explicit UI-candidate ecosystem preflight, and merge UI with a merge commit.
4. Do not squash or rebase away reviewed release commits that remain part of the pinned verification history.

The workflows enforce immutable remote-object reachability and do not fall back to mutable branches or registry packages. The stable bootstrap ref lets companion workflows load the reviewed preflight implementation before the final UI commit references their heads.

`npm run build` synchronizes manifest-driven component and overflow inventories and uses exactly pinned CSS Tree parsing and Lightning CSS formatting/minification. Every transform resolves the package Browserslist policy through `browserslistToTargets`. Generated minified bundles retain the release banner while preserving grammar-sensitive selector and `calc()` whitespace.

The npm artifact is library-focused: `dist/`, `styles/`, docs, and metadata. Demo pages, favicon source assets, and social preview images remain checked in for GitHub Pages but are excluded from the tarball to keep package installs small.

## Publish

No package, tag, or registry release occurs without explicit approval. Release tags must use the `v<package-version>` form and point to the reviewed commit on `main`.

Run the coordinated checked-out ecosystem proof from this repository:

```bash
npm run check:ecosystem:packs -- --layout-repo ../Layout-Style-CSS --interactive-repo ../Interactive-Surface-CSS --layout-docs-repo ../Layout-Style-CSS --interactive-docs-repo ../Interactive-Surface-CSS
```

```bash
npm publish
```

`prepublishOnly` runs `npm run release:verify`, so a direct `npm publish` still has the default fast release gate. For GitHub releases, push or dispatch the matching package tag, such as `v2.8.0`, only after the release PR is merged. The release workflows verify that `package.json`, `package-lock.json`, `CHANGELOG.md`, generated dist banners, and ecosystem pins are aligned before publishing. Dispatch the protected npm workflow from the current `main` workflow file when recovering publication for a release that has already passed Release Version Alignment.

The repository `NPM_TOKEN` secret must authenticate to npm as a user that appears in `npm owner ls ui-style-kit-css`. If the token belongs to another npm account or lacks package publish rights, npm may report a misleading registry `E404` at publish time.

## Versioning

```bash
npm run release:patch
npm run release:minor
npm run release:major
```

Use patch for compatible fixes, minor for new themes, presets, component capabilities, or browser-support contracts, and major for incompatible public API changes. Version `2.8.0` is a compatible minor release because it adds Style Studio capabilities while retaining the preset and semantic component APIs. Future feature versioning continues to follow this policy.
