/**
 * @file interactive-action-contrast.spec.js
 * @description Verifies semantic action paint and real icon artwork through the published composition.
 */
import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { PNG } from 'pngjs';

const require = createRequire(import.meta.url);
const manifest = JSON.parse(readFileSync('manifest.json', 'utf8'));
const visualCss = readFileSync('dist/ui-style-kit.visual.css', 'utf8');
const compositionCss = readFileSync('styles/component-composition.css', 'utf8');
const bridgeCss = readFileSync('styles/interactive-surface-theme.css', 'utf8');
const stateCss = readFileSync(require.resolve('interactive-surface-css/state-core.css'), 'utf8');
const iconRoot = path.dirname(require.resolve('ui-style-kit-icons/package.json'));
const iconCss = readFileSync(require.resolve('ui-style-kit-icons/css.css'), 'utf8');
const iconModule = path
  .relative(iconRoot, require.resolve('ui-style-kit-icons/element'))
  .replaceAll(path.sep, '/');
const filledVariants = ['primary', 'secondary', 'accent', 'warning', 'danger'];
const levels = ['1', '2', '3'];

/**
 * Load the real custom element and asset files from the installed icon package
 * in a strictly local browser fixture.
 * @param {import('@playwright/test').Page} page Active browser page.
 * @returns {Promise<void>} Resolves after the browser registers the icon element.
 */
async function loadFixture(page) {
  const origin = 'https://usk-action-fixture.invalid';
  await page.route(`${origin}/**`, async (route) => {
    const pathname = new URL(route.request().url()).pathname;
    if (pathname === '/') {
      return route.fulfill({
        contentType: 'text/html',
        body: `<!doctype html><html lang="en"><head><script type="module" src="/icons/${iconModule}"></script></head><body data-icon-base="/icons/"></body></html>`,
      });
    }
    const mappings = [
      ['/icons/', iconRoot],
      ['/assets/', path.resolve('dist/assets')],
    ];
    for (const [prefix, root] of mappings) {
      if (!pathname.startsWith(prefix)) continue;
      const absolute = path.resolve(root, decodeURIComponent(pathname.slice(prefix.length)));
      const relative = path.relative(root, absolute);
      if (relative.startsWith('..') || path.isAbsolute(relative)) break;
      try {
        return await route.fulfill({ path: absolute });
      } catch {
        return route.fulfill({ status: 404, body: 'Fixture file unavailable' });
      }
    }
    return route.fulfill({ status: 404, body: 'Unknown fixture resource' });
  });
  await page.goto(`${origin}/`);
  for (const content of [visualCss, compositionCss, iconCss, bridgeCss, stateCss]) {
    await page.addStyleTag({ content });
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForFunction(() => Boolean(customElements.get('usk-icon')));
}

/**
 * Compare the actual painted icon pixels with the same surface after hiding
 * only its artwork. This includes gradients, translucent paint and state overlays.
 * @param {import('@playwright/test').Locator} icon Visible SVG custom element.
 * @returns {Promise<{peak: number, legiblePixels: number}>} Rendered contrast evidence.
 */
async function measureArtwork(icon) {
  const painted = PNG.sync.read(await icon.screenshot({ animations: 'disabled', scale: 'css' }));
  const previous = await icon.evaluate((element) => {
    const value = element.style.getPropertyValue('opacity');
    const priority = element.style.getPropertyPriority('opacity');
    element.style.setProperty('opacity', '0', 'important');
    return { value, priority };
  });
  let backing;
  try {
    backing = PNG.sync.read(await icon.screenshot({ animations: 'disabled', scale: 'css' }));
  } finally {
    await icon.evaluate((element, { value, priority }) => {
      if (value) element.style.setProperty('opacity', value, priority);
      else element.style.removeProperty('opacity');
    }, previous);
  }
  expect([painted.width, painted.height]).toEqual([backing.width, backing.height]);
  const luminance = (pixels, offset) =>
    [0.2126, 0.7152, 0.0722].reduce((total, weight, index) => {
      const channel = pixels[offset + index] / 255;
      return (
        total + weight * (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
      );
    }, 0);
  let peak = 1;
  let legiblePixels = 0;
  for (let offset = 0; offset < painted.data.length; offset += 4) {
    const changed = [0, 1, 2].some(
      (index) => Math.abs(painted.data[offset + index] - backing.data[offset + index]) >= 8,
    );
    if (!changed) continue;
    const pair = [luminance(painted.data, offset), luminance(backing.data, offset)];
    const contrast = (Math.max(...pair) + 0.05) / (Math.min(...pair) + 0.05);
    peak = Math.max(peak, contrast);
    if (contrast >= 3) legiblePixels++;
  }
  return { peak, legiblePixels };
}

/**
 * Configure one published preset, palette and mode for the real icon fixture.
 * @param {import('@playwright/test').Page} page Browser fixture.
 * @param {{preset: string, theme?: string, mode: string, markup: string}} configuration Control specimen.
 * @returns {Promise<void>} Resolves after the corresponding SVG artwork loads.
 */
async function configure(page, { preset, theme, mode, markup }) {
  await page.evaluate(
    ({ preset, theme, mode, markup }) => {
      document.body.dataset.ui = preset;
      document.body.dataset.mode = mode;
      if (theme) document.body.dataset.theme = theme;
      else delete document.body.dataset.theme;
      document.body.innerHTML = markup;
    },
    { preset, theme, mode, markup },
  );
  await page.waitForFunction(() =>
    Array.from(document.querySelectorAll('usk-icon')).every(
      (icon) => icon.shadowRoot?.querySelector('svg') && !icon.hasAttribute('data-loading'),
    ),
  );
}

test('bridged filled actions retain rendered artwork contrast through gradients and elevation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 760, height: 520 });
  await loadFixture(page);
  const cases = [
    {
      preset: 'cyberpunk',
      prefix: 'cyber',
      theme: 'arctic-indigo',
      mode: 'dark',
      variant: 'accent',
      level: '2',
    },
    {
      preset: 'paper-editorial',
      prefix: 'paper',
      theme: 'heritage-brass',
      mode: 'dark',
      variant: 'accent',
      level: '3',
    },
    {
      preset: 'technical-blueprint',
      prefix: 'blueprint',
      theme: 'midnight-gold',
      mode: 'dark',
      variant: 'secondary',
      level: '1',
    },
    {
      preset: 'minimal-saas',
      prefix: 'saas',
      theme: 'electric-noir',
      mode: 'light',
      variant: 'accent',
      level: '2',
    },
  ];
  for (const item of cases) {
    await configure(page, {
      ...item,
      markup: `<button aria-label="Open menu" class="usk-button usk-icon-button ${item.prefix}-button ${item.prefix}-icon-button interactive-surface" data-surface-variant="${item.variant}" data-surface-level="${item.level}"><span class="usk-button__icon"><usk-icon name="menu" variant="monochrome" size="1.75rem"></usk-icon></span></button>`,
    });
    const button = page.getByRole('button', { name: 'Open menu' });
    const icon = button.locator('usk-icon');
    await page.mouse.move(750, 510);
    for (const state of ['rest', 'hover', 'focus']) {
      if (state === 'hover') await button.hover();
      if (state === 'focus') {
        await page.mouse.move(750, 510);
        await button.focus();
      }
      const measurement = await measureArtwork(icon);
      const label = `${item.preset}/${item.mode}/${item.variant}/${item.level}/${state}`;
      expect(measurement.peak, label).toBeGreaterThanOrEqual(3);
      expect(measurement.legiblePixels, label).toBeGreaterThanOrEqual(4);
    }
  }
});

test('control ink follows its semantic foreground during reduced-motion appearance switches', async ({
  page,
}) => {
  await loadFixture(page);
  await configure(page, {
    preset: 'minimal-saas',
    mode: 'light',
    theme: 'midnight-gold',
    markup: `<button class="usk-button saas-button interactive-surface" data-surface-variant="primary" data-surface-level="1"><span class="usk-button__icon"><usk-icon name="menu" variant="monochrome" size="1.75rem"></usk-icon></span><span class="usk-button__label">Action</span></button>`,
  });
  const evidence = await page.evaluate(() => {
    const control = document.querySelector('button');
    const descendants = Array.from(control.querySelectorAll('span, usk-icon'));
    return ['light', 'dark', 'contrast'].map((mode) => {
      document.body.dataset.mode = mode;
      const foreground = getComputedStyle(control).color;
      return {
        mode,
        foreground,
        descendants: descendants.map((element) => {
          const style = getComputedStyle(element);
          return { color: style.color, transition: style.transitionDuration };
        }),
      };
    });
  });
  for (const { mode, foreground, descendants } of evidence) {
    for (const descendant of descendants) {
      expect(descendant.color, mode).toBe(foreground);
      expect(descendant.transition, mode).toBe('0s');
    }
  }
});

test('bridged filled action variants preserve semantic paint across all presets and palettes', async ({
  page,
}) => {
  test.setTimeout(120_000);
  await loadFixture(page);
  const audit = await page.evaluate(
    ({ presets, modes, themes, filledVariants, levels }) => {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 1;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      const paints = new Map();
      const rgba = (value) => {
        if (paints.has(value)) return paints.get(value);
        if (!CSS.supports('color', value)) return null;
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = value;
        context.fillRect(0, 0, 1, 1);
        const color = Array.from(context.getImageData(0, 0, 1, 1).data, (channel) => channel / 255);
        paints.set(value, color);
        return color;
      };
      const luminance = (color) =>
        color
          .slice(0, 3)
          .reduce(
            (total, channel, index) =>
              total +
              [0.2126, 0.7152, 0.0722][index] *
                (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4),
            0,
          );
      const over = (front, back) =>
        back
          .slice(0, 3)
          .map((channel, index) => front[index] * front[3] + channel * (1 - front[3]))
          .concat(1);
      const ratio = (front, back) => {
        const values = [luminance(front), luminance(back)];
        return (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
      };
      const samples = [];
      const failures = { gradient: 0, background: 0, foreground: 0, inheritedInk: 0, contrast: 0 };
      let failureCount = 0;
      let checked = 0;
      for (const { id, prefix } of presets) {
        document.body.dataset.ui = id;
        document.body.innerHTML = filledVariants
          .flatMap((variant) =>
            levels.flatMap((level) => [
              `<button class="usk-button usk-icon-button ${prefix}-button ${prefix}-icon-button interactive-surface" data-surface-variant="${variant}" data-surface-level="${level}" aria-label="Action"><span class="usk-button__icon"><svg width="24" height="24" viewBox="0 0 24 24"><path stroke="currentColor" d="M3 12h18" stroke-width="2"/></svg></span></button>`,
              `<a href="#action" class="usk-link usk-button ${prefix}-button interactive-surface" data-link-presentation="control" data-surface-variant="${variant}" data-surface-level="${level}"><span class="usk-link__label">Action</span></a>`,
            ]),
          )
          .join('');
        const elements = Array.from(
          document.querySelectorAll('.interactive-surface'),
          (control) => ({ control, slot: control.firstElementChild }),
        );
        for (const theme of [null, ...themes]) {
          if (theme) document.body.dataset.theme = theme;
          else delete document.body.dataset.theme;
          for (const mode of modes) {
            document.body.dataset.mode = mode;
            const backdrop = over(
              rgba(getComputedStyle(document.body).backgroundColor),
              [1, 1, 1, 1],
            );
            for (const { control, slot } of elements) {
              const style = getComputedStyle(control);
              const expectedBackground = style.getPropertyValue('--interactive-surface-bg').trim();
              const expectedForeground = style.getPropertyValue('--interactive-surface-fg').trim();
              const slotColor = getComputedStyle(slot).color;
              const background = over(rgba(style.backgroundColor), backdrop);
              const contrast = ratio(over(rgba(slotColor), background), background);
              const samePaint = (actual, expected) => {
                const expectedChannels = rgba(expected);
                return (
                  expectedChannels &&
                  rgba(actual).every((channel, index) => channel === expectedChannels[index])
                );
              };
              checked++;
              const checks = {
                gradient: style.backgroundImage === 'none',
                background: samePaint(style.backgroundColor, expectedBackground),
                foreground: samePaint(style.color, expectedForeground),
                inheritedInk: slotColor === style.color,
                contrast: contrast >= 4.5,
              };
              if (Object.values(checks).every(Boolean)) continue;
              for (const [name, passed] of Object.entries(checks)) {
                if (!passed) failures[name]++;
              }
              failureCount++;
              if (samples.length < 12)
                samples.push({
                  preset: id,
                  theme: theme ?? 'reference',
                  mode,
                  tag: control.tagName,
                  variant: control.dataset.surfaceVariant,
                  level: control.dataset.surfaceLevel,
                  background: style.backgroundColor,
                  expectedBackground,
                  backgroundImage: style.backgroundImage.slice(0, 160),
                  foreground: style.color,
                  expectedForeground,
                  slotColor,
                  contrast,
                });
            }
          }
        }
      }
      return { checked, failureCount, failures, samples };
    },
    {
      presets: manifest.presets,
      themes: manifest.themes,
      modes: manifest.modes,
      filledVariants,
      levels,
    },
  );
  expect(audit.checked).toBe(
    manifest.presets.length *
      (manifest.themes.length + 1) *
      manifest.modes.length *
      filledVariants.length *
      levels.length *
      2,
  );
  expect(
    audit.failureCount,
    JSON.stringify({ failures: audit.failures, samples: audit.samples }, null, 2),
  ).toBe(0);
});

test('control icon slots preserve authored artwork dimensions across published presets', async ({
  page,
}) => {
  test.setTimeout(90_000);
  await loadFixture(page);
  for (const { id: preset, prefix } of manifest.presets) {
    for (const mode of manifest.modes) {
      await configure(page, {
        preset,
        mode,
        theme: 'midnight-gold',
        markup: `<button aria-label="Sized icon" class="usk-button usk-icon-button ${prefix}-button ${prefix}-icon-button interactive-surface" data-surface-variant="subtle"><span class="usk-button__icon"><usk-icon name="menu" variant="monochrome" size="1.75rem"></usk-icon></span></button>
          <button aria-label="Default icon" class="usk-icon-button ${prefix}-icon-button"><span><usk-icon name="menu" variant="monochrome"></usk-icon></span></button>`,
      });
      for (const [label, size] of [
        ['Sized icon', 28],
        ['Default icon', 24],
      ]) {
        const control = page.getByRole('button', { name: label });
        const geometry = await control.evaluate((button) => {
          const icon = button.querySelector('usk-icon');
          const art = icon.shadowRoot.querySelector('svg').getBoundingClientRect();
          const bounds = button.getBoundingClientRect();
          const style = getComputedStyle(icon);
          return {
            width: art.width,
            height: art.height,
            targetWidth: bounds.width,
            targetHeight: bounds.height,
            margin: style.margin,
            padding: style.padding,
            contained:
              art.left >= bounds.left - 0.5 &&
              art.right <= bounds.right + 0.5 &&
              art.top >= bounds.top - 0.5 &&
              art.bottom <= bounds.bottom + 0.5,
          };
        });
        const state = `${preset}/${mode}/${label}`;
        expect(geometry.width, state).toBeCloseTo(size, 0);
        expect(geometry.height, state).toBeCloseTo(size, 0);
        expect(geometry.targetWidth, state).toBeGreaterThanOrEqual(44);
        expect(geometry.targetHeight, state).toBeGreaterThanOrEqual(44);
        expect(geometry.margin, state).toBe('0px');
        expect(geometry.padding, state).toBe('0px');
        expect(geometry.contained, state).toBe(true);
      }
    }
  }
});
