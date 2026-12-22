# Release Preparation

The current local target is `ui-style-kit-css@2.9.1` (compatible patch version). The package version, lockfile,
manifest, generated bundle banners, README, changelog, and maintained documentation
must agree before publication.

This release repairs semantic action paint across all three elevations, control icon sizing, and immediate color inheritance during reduced-motion appearance changes. See [the 2.9.1 notes](https://github.com/Foscat/ui-style-kit-css/blob/main/docs/RELEASE-2.9.1.md) for scope and use the established release verification and npm publishing workflow.

Run focused regressions during development. At final verification, rebuild assets,
check CSS lint, documented imports, semantic contracts, contrast, compatibility,
ownership, package contents, and the complete authorized browser/ecosystem gates.
Do not treat static checks as rendered accessibility or cross-browser proof.

The tracked `wiki/` directory is the local source. These edits do not publish the
hosted GitHub Wiki. A release tag, GitHub Release, npm publication, wiki publication,
and deployment are separate actions requiring an explicit handoff.

See the repository's maintained [publishing guide](https://github.com/Foscat/ui-style-kit-css/blob/main/docs/PUBLISHING.md)
for protected workflows and resumable matrix commands. Do not publish while a
required gate is failed, blocked, or unverified.
