import { describe, it, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

describe('Production build', () => {
  before(async () => {
    await build({
      root: rootDir,
      logLevel: 'silent',
    });
  });

  it('creates dist/index.html with app mount point', () => {
    const indexPath = path.join(distDir, 'index.html');
    assert.ok(fs.existsSync(indexPath), 'dist/index.html must exist');

    const html = fs.readFileSync(indexPath, 'utf8');
    assert.ok(html.length > 0, 'dist/index.html must not be empty');
    assert.match(html, /<div\s+id="app"/, 'dist/index.html must contain #app root');
  });

  it('references existing local JS and CSS assets with relative paths', () => {
    const html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

    const scriptMatches = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
    const styleMatches = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map((m) => m[1]);

    const localRefs = [...scriptMatches, ...styleMatches].filter((ref) => !/^https?:\/\//.test(ref));
    assert.ok(scriptMatches.length > 0, 'dist/index.html must include at least one script');
    assert.ok(styleMatches.some((href) => !/^https?:\/\//.test(href)), 'dist/index.html must include a local stylesheet');

    for (const ref of localRefs) {
      assert.ok(ref.startsWith('./'), `Asset reference "${ref}" should be relative (start with ./)`);
      const assetPath = path.resolve(distDir, ref);
      assert.ok(fs.existsSync(assetPath), `Referenced asset "${ref}" must exist in dist`);
      assert.ok(fs.statSync(assetPath).size > 0, `Referenced asset "${ref}" must not be empty`);
    }
  });

  it('emits non-empty JS and CSS bundles in dist/assets', () => {
    const assetsDir = path.join(distDir, 'assets');
    assert.ok(fs.existsSync(assetsDir), 'dist/assets directory must exist');

    const files = fs.readdirSync(assetsDir);
    const jsBundles = files.filter((f) => f.endsWith('.js'));
    const cssBundles = files.filter((f) => f.endsWith('.css'));

    assert.ok(jsBundles.length > 0, 'dist/assets must contain at least one JS bundle');
    assert.ok(cssBundles.length > 0, 'dist/assets must contain at least one CSS bundle');

    for (const file of [...jsBundles, ...cssBundles]) {
      const filePath = path.join(assetsDir, file);
      assert.ok(fs.statSync(filePath).size > 0, `Bundle "${file}" must not be empty`);
    }
  });
});
