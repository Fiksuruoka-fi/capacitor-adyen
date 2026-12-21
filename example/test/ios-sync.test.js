import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, realpathSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test('iOS sync uses the installed plugin without rewriting the publishable Swift package', () => {
  const source = '../Package.swift';
  const installed = 'node_modules/@foodello/capacitor-adyen/Package.swift';
  assert.notEqual(realpathSync(installed), realpathSync(source), 'Run npm ci in the example before syncing');
  const original = readFileSync(source, 'utf8');
  assert.match(original, /github\.com\/ionic-team\/capacitor\.git/);

  const cli = fileURLToPath(import.meta.resolve('@capacitor/cli/bin/capacitor'));
  execFileSync(process.execPath, [cli, 'sync', 'ios'], { stdio: 'inherit' });

  assert.equal(readFileSync(source, 'utf8'), original);
  assert.match(readFileSync(installed, 'utf8'), /symlinks\/capacitor-ios/);
});
