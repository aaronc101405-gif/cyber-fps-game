/**
 * ============================================================================
 * AETHER STRIKE // Standalone Test Suite (test.mjs)
 * Run with: node --test test.mjs
 * ============================================================================
 * Validates the single-file HTML bundle(s), weapon/enemy/power-up definitions,
 * DOM elements required by the game loop, and the leaderboard score payload
 * contract without requiring external test frameworks or browser binaries.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT_DIR = process.cwd();
const CANDIDATE_HTML_PATHS = [
  path.join(ROOT_DIR, 'index.html'),
  path.join(ROOT_DIR, 'dist', 'index.html')
];

/**
 * Locate the primary game HTML file in the workspace.
 * @returns {{ filePath: string, html: string }}
 */
function loadGameHtml() {
  for (const candidate of CANDIDATE_HTML_PATHS) {
    if (fs.existsSync(candidate)) {
      return {
        filePath: candidate,
        html: fs.readFileSync(candidate, 'utf8')
      };
    }
  }
  throw new Error('Could not find index.html or dist/index.html in the current directory.');
}

/**
 * Extract the inline <script> block from the HTML file.
 * @param {string} html
 * @returns {string}
 */
function extractInlineScript(html) {
  const match = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>\s*<\/body>/i);
  assert.ok(match && match[1], 'Expected an inline <script> block inside <body>.');
  return match[1];
}

/**
 * Evaluate the weapon, enemy, and upgrade constants from the game script
 * inside a lightweight sandbox so we can assert their exact properties.
 * @param {string} scriptSource
 */
function evaluateGameConstants(scriptSource) {
  const sandbox = {
    console,
    Math,
    Number,
    String,
    Boolean,
    Array,
    Object,
    JSON,
    Set,
    Map,
    RegExp,
    Error,
    THREE: {
      Vector3: class Vector3 {
        constructor(x = 0, y = 0, z = 0) {
          this.x = x;
          this.y = y;
          this.z = z;
        }
        set(x, y, z) {
          this.x = x;
          this.y = y;
          this.z = z;
          return this;
        }
      }
    }
  };

  // Slice before Three.js DOM initialization so constants can be verified cleanly
  const marker = '// 3. THREE.JS SCENE, RENDERER & LIGHTING SETUP';
  const markerIndex = scriptSource.indexOf(marker);
  assert.ok(markerIndex !== -1, 'Expected section marker before Three.js scene setup.');

  const constantsSnippet = `
    ${scriptSource.slice(0, markerIndex)}
    globalThis.__TEST_EXPORTS__ = {
      ARENA_HALF_SIZE,
      PLAYER_HEIGHT,
      GRAVITY,
      WEAPON_CONFIGS
    };
  `;

  vm.runInNewContext(constantsSnippet, sandbox, { timeout: 1000 });
  return sandbox.__TEST_EXPORTS__;
}

/**
 * Evaluate UPGRADE_POOL by isolating its declaration from the game script.
 * @param {string} scriptSource
 */
function evaluateUpgradePool(scriptSource) {
  const startMarker = 'const UPGRADE_POOL = [';
  const endMarker = 'function openUpgradeScreen()';
  const startIdx = scriptSource.indexOf(startMarker);
  const endIdx = scriptSource.indexOf(endMarker);

  assert.ok(startIdx !== -1 && endIdx !== -1, 'Expected UPGRADE_POOL block in script.');

  const mockState = {
    maxHealth: 100,
    health: 40,
    maxArmor: 100,
    armor: 20,
    ammo: { 4: 1 },
    buffs: {
      damageMult: 1.0,
      speedMult: 1.0,
      fireRateMult: 1.0,
      lifeSteal: 0,
      bonusMaxBombs: 0
    }
  };

  const sandbox = {
    console,
    Math,
    Number,
    String,
    Array,
    Object,
    state: mockState,
    WEAPON_CONFIGS: { 4: { maxBombs: 4 } }
  };

  const snippet = `
    ${scriptSource.slice(startIdx, endIdx)}
    globalThis.__UPGRADE_POOL__ = UPGRADE_POOL;
  `;

  vm.runInNewContext(snippet, sandbox, { timeout: 1000 });
  return { pool: sandbox.__UPGRADE_POOL__, mockState };
}

test('HTML bundle exists and includes required scripts, styles, and DOM containers', () => {
  const { html } = loadGameHtml();

  assert.match(html, /<title>AETHER STRIKE/i);
  assert.match(html, /cdn\.tailwindcss\.com/);
  assert.match(html, /three\.min\.js/);
  assert.match(html, /id="game-canvas"/);
  assert.match(html, /id="player-name-input"/);
  assert.match(html, /id="btn-deploy"/);
  assert.match(html, /id="upgrade-screen"/);
  assert.match(html, /id="gameover-screen"/);
  assert.match(html, /id="go-score"/);
  assert.doesNotMatch(html, /\balert\s*\(/);
});

test('Weapon configs define all 4 tactical slots with valid stats', () => {
  const { html } = loadGameHtml();
  const scriptSource = extractInlineScript(html);
  const { WEAPON_CONFIGS, ARENA_HALF_SIZE, PLAYER_HEIGHT, GRAVITY } = evaluateGameConstants(scriptSource);

  assert.equal(ARENA_HALF_SIZE, 44);
  assert.ok(PLAYER_HEIGHT > 1);
  assert.ok(GRAVITY > 0);

  assert.deepEqual(Object.keys(WEAPON_CONFIGS).map(Number), [1, 2, 3, 4]);
  assert.equal(WEAPON_CONFIGS[1].slotType, 'PRIMARY');
  assert.equal(WEAPON_CONFIGS[1].auto, true);
  assert.equal(WEAPON_CONFIGS[1].magSize, 32);

  assert.equal(WEAPON_CONFIGS[2].slotType, 'SECONDARY');
  assert.equal(WEAPON_CONFIGS[2].auto, false);
  assert.equal(WEAPON_CONFIGS[2].magSize, 8);

  assert.equal(WEAPON_CONFIGS[3].slotType, 'MELEE');
  assert.ok(WEAPON_CONFIGS[3].range > 0);

  assert.equal(WEAPON_CONFIGS[4].slotType, 'ARTILLERY');
  assert.ok(WEAPON_CONFIGS[4].blastRadius > 0);
  assert.equal(WEAPON_CONFIGS[4].maxBombs, 4);
});

test('Inter-wave power-ups apply life, shield, damage, and ordnance buffs cleanly', () => {
  const { html } = loadGameHtml();
  const scriptSource = extractInlineScript(html);
  const { pool, mockState } = evaluateUpgradePool(scriptSource);

  assert.ok(Array.isArray(pool) && pool.length >= 3, 'Expected at least 3 power-up upgrades.');

  for (const upgrade of pool) {
    assert.ok(typeof upgrade.id === 'string' && upgrade.id.length > 0);
    assert.ok(typeof upgrade.title === 'string' && upgrade.title.length > 0);
    assert.ok(typeof upgrade.desc === 'string' && upgrade.desc.length > 0);
    assert.equal(typeof upgrade.apply, 'function');
  }

  const vitalityBuff = pool.find((u) => u.id === 'titan_vitality');
  assert.ok(vitalityBuff, 'Expected titan_vitality upgrade.');
  vitalityBuff.apply();
  assert.equal(mockState.maxHealth, 135);
  assert.equal(mockState.health, 105);

  const damageBuff = pool.find((u) => u.id === 'plasma_overcharge');
  assert.ok(damageBuff, 'Expected plasma_overcharge upgrade.');
  damageBuff.apply();
  assert.equal(mockState.buffs.damageMult, 1.22);
});

test('Score submission targets the expected endpoint with playerName and numeric score', () => {
  const { html } = loadGameHtml();
  const scriptSource = extractInlineScript(html);

  assert.match(scriptSource, /https:\/\/ai-club-arcade\.vercel\.app\/api\/scores/);
  assert.match(scriptSource, /method:\s*['"]POST['"]/);
  assert.match(scriptSource, /playerName/);
  assert.match(scriptSource, /score:\s*Number\(score\)/);
});