/**
 * Kalkulator budget bitrate Status WA Auto-Fit (identik bot WA .khususwa).
 * Menjaga resolusi hingga 1080p dan FPS asli tetap utuh sambil mengecilkan ukuran file <= ~15 MB.
 */
export function computeWaAutoFitPlan({
  durationSec = 30,
  sourceVideoKbps = 0,
  sourceFps = 60,
  targetMaxMB = 14.0,
  maxPeakKbps = 7200
} = {}) {
  const safeDurSec = Math.max(1, Number(durationSec) || 30);
  const crf = safeDurSec > 45 ? 21 : 20;
  const audioKbps = safeDurSec <= 25 ? 128 : 96;
  const totalBudgetKbps = Math.floor((targetMaxMB * 8 * 1024) / safeDurSec);
  const budgetVidKbps = Math.max(450, Math.round(totalBudgetKbps - audioKbps));
  const sourceCapKbps = sourceVideoKbps > 0
    ? Math.max(450, Math.round(sourceVideoKbps * 0.92))
    : maxPeakKbps;
  const cappedVidKbps = Math.max(450, Math.min(budgetVidKbps, maxPeakKbps, sourceCapKbps));
  const bufsizeKbps = Math.max(600, Math.round(cappedVidKbps * 1.15));
  const gop = Math.max(24, Math.min(60, Math.round(sourceFps || 60)));
  const keyintMin = Math.max(12, Math.round(gop / 2));

  return {
    safeDurSec,
    crf,
    audioKbps,
    budgetVidKbps,
    cappedVidKbps,
    bufsizeKbps,
    gop,
    keyintMin
  };
}
