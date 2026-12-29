export function calculateIeltsOverall(scores: readonly number[]): number {
  if (scores.length !== 4 || scores.some(score => !Number.isFinite(score) || score < 0 || score > 9 || score * 2 !== Math.round(score * 2))) {
    throw new RangeError("Enter four IELTS bands from 0 to 9 in half-band steps.");
  }
  return Math.round((scores.reduce((sum, score) => sum + score, 0) / 4) * 2) / 2;
}
