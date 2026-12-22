import test from 'node:test';
import assert from 'node:assert/strict';
import { scrollProgress, companionOpacity } from '../src/lib/motion.ts';

test('the spider reaches each end of the thread and travels back up', () => {
  const positions = [0, 600, 1200, 600, 0].map(y => scrollProgress(y, 2000, 800));
  assert.deepEqual(positions, [0, 0.5, 1, 0.5, 0]);
});

test('short pages and browser overscroll cannot send the spider off its thread', () => {
  assert.equal(scrollProgress(0, 600, 800), 0);
  assert.equal(scrollProgress(-80, 2000, 800), 0);
  assert.equal(scrollProgress(1600, 2000, 800), 1);
  assert.equal(scrollProgress(Number.NaN, 2000, 800), 0);
  assert.equal(scrollProgress(80, Infinity, 800), 0);
});

test('the thread position follows changes in the document and viewport height', () => {
  assert.equal(scrollProgress(300, 2000, 800), 0.25);
  assert.equal(scrollProgress(300, 2400, 900), 0.2);
  assert.equal(scrollProgress(300, 2400, 400), 0.15);
});

test('the companion gives way to the contact spider progressively', () => {
  for (const height of [320, 568, 768, 900, 1080]) {
    assert.equal(companionOpacity(height + 1, height), 1);
    assert.equal(companionOpacity(height * 0.85, height), 1);
    assert.ok(Math.abs(companionOpacity(height * 0.62, height) - 0.5) < 1e-8);
    assert.equal(companionOpacity(height * 0.50, height), 0);
    assert.equal(companionOpacity(-80, height), 0);
  }
});

test('the companion remains visible when contact geometry is unavailable', () => {
  assert.equal(companionOpacity(Infinity, 640), 1);
  assert.equal(companionOpacity(NaN, 800), 1);
  assert.equal(companionOpacity(0, 0), 1);
});
