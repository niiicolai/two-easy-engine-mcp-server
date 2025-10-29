/**
 * @function pointsToSegments
 * @description Convert 2d-points to line segments (e.g. [x1, y1, x2, y2])
 * @param points An array with array of 2d-points (e.g. [[x1, y1], [x2, y2]])
 * @returns {number[][]}
 */
export function pointsToSegments(
  points: [number, number, ...unknown[]][]
): number[][] {
  const segments = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    segments.push([x1, y1, x2, y2]);
  }
  return segments;
}
