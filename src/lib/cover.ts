// All positions are percentages. The crop rectangle is in original image pixels.
export function cover(width: number, height: number, ratio: number,
                      x: number, y: number, alignX: number, alignY: number) {
  const w = Math.min(width, height * ratio);
  const h = Math.min(height, width / ratio);
  const left = (width - w) * alignX / 100;
  const top = (height - h) * alignY / 100;
  const px = (width * x - 100 * left) / w;
  const py = (height * y - 100 * top) / h;
  const visible = px >= 0 && px <= 100 && py >= 0 && py <= 100;
  return { w, h, left, top, px, py, visible };
}

export function centerPoint(point: number, size: number, cropped: number) {
  if (size === cropped) return 50;
  return Math.max(0, Math.min(100, (point * size - cropped * 50) / (size - cropped)));
}
