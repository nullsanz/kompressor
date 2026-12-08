import test from 'node:test';
import assert from 'node:assert/strict';
import { computeWaAutoFitPlan } from './waAutoFitPlan.js';
import { PRESETS } from '../constants/presets.js';

test('preset khususwa selaras dengan spec WA Auto-Fit <= 15 MB & 60 FPS BT.709', () => {
  const waPreset = PRESETS.find((p) => p.id === 'khususwa');
  assert.ok(waPreset);
  assert.equal(waPreset.targetMaxSizeMB, 14.0);
  assert.equal(waPreset.maxPeakKbps, 7200);
  assert.ok(waPreset.extraArgs.includes('-colorspace'));
  assert.ok(waPreset.extraArgs.includes('bt709'));
  assert.ok(waPreset.extraArgs.includes('mp42'));
  assert.ok(waPreset.scaleFilter.includes('out_color_matrix=bt709'));
});

test('computeWaAutoFitPlan web menjaga 1080p & 60fps GOP sambil menekan file 30 Mbps', () => {
  const p30 = computeWaAutoFitPlan({ durationSec: 30, sourceVideoKbps: 30000, sourceFps: 60 });
  assert.equal(p30.gop, 60);
  assert.equal(p30.keyintMin, 30);
  assert.equal(p30.crf, 20);
  assert.equal(p30.audioKbps, 96);
  assert.ok(p30.cappedVidKbps <= 4000);
});
