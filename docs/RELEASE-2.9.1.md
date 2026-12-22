# UI Style Kit CSS 2.9.1

Owner: Sanderson Technology Enterprises LLC

This accessibility patch preserves paired semantic action foregrounds and fills across all three elevation levels. Native and semantic actions use their selected solid fill even when a preset supplies decorative gradients. Borders and shadows continue to communicate elevation, and Interactive Surface CSS retains ownership of feedback and interaction states.

Control icon hosts have no inherited spacing floor. Icon-only controls reserve a 1.5rem default artwork size, honor larger explicit dimensions, and provide at least 44px of action target space. Reduced-motion preset rules disable transitions so control labels and icons inherit the current appearance immediately.

The release also includes the shared select indicators and Style Studio state/export improvements merged after 2.9.0. The development-only ESLint dependency graph is refreshed to cross-spawn 7.1.2 and minimatch 11.0.21 to address the current npm audit advisories. Existing presets, palette identifiers, guided corner choices, semantic classes, and package entrypoints remain available.

The current companion contract uses `interactive-surface-css@1.7.3` and `layout-style-css@3.2.3`. The release smoke tests cover real SVG artwork, normal/hover/focus contrast, 46,800 appearance and action combinations, and icon geometry across the full preset catalog. Generated CSS, manifests, documentation, and package metadata must agree with the reviewed source before publication.
