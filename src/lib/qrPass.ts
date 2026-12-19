/**
 * Generates a crisp deterministic geometric SVG matrix representing a booking pass code.
 * Designed for quick visual scanning & pass verification at Puerta de Oro station without external dependencies.
 */
export function buildPassQrSvg(code: string): string {
  const size = 21;
  const cell = 6;
  const padding = 12;
  const viewSize = size * cell + padding * 2;

  const isFinder = (r: number, c: number) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= size - 7;
    const inBottomLeft = r >= size - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const finderFilled = (r: number, c: number, top: number, left: number) => {
    const dr = r - top;
    const dc = c - left;
    if (dr === 0 || dr === 6 || dc === 0 || dc === 6) return true;
    if (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4) return true;
    return false;
  };

  // Seeded hash from reservation code
  let seed = 2166136261;
  for (let i = 0; i < code.length; i++) {
    seed ^= code.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }

  const nextBit = (r: number, c: number) => {
    let h = seed ^ (r * 73856093) ^ (c * 19349663);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) & 1) === 1;
  };

  const rects: string[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let filled = false;
      if (r < 7 && c < 7) {
        filled = finderFilled(r, c, 0, 0);
      } else if (r < 7 && c >= size - 7) {
        filled = finderFilled(r, c, 0, size - 7);
      } else if (r >= size - 7 && c < 7) {
        filled = finderFilled(r, c, size - 7, 0);
      } else if ((r === 7 && (c < 8 || c >= size - 8)) || (c === 7 && (r < 8 || r >= size - 8))) {
        filled = false;
      } else if (!isFinder(r, c)) {
        filled = nextBit(r, c);
      }

      if (filled) {
        const x = padding + c * cell;
        const y = padding + r * cell;
        rects.push(`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="1.1" fill="#0B1F3A" />`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewSize} ${viewSize}" width="${viewSize}" height="${viewSize}" role="img" aria-label="Código digital de reserva ${code}">
    <rect width="${viewSize}" height="${viewSize}" rx="14" fill="#FFFFFF" />
    ${rects.join('')}
  </svg>`;
}
