export type Flight = {
  size: number;
  duration: number;
  progress: number[];
  x: number[];
  y: number[];
  rotation: string[];
};

const STEPS = 24;

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

const bezier = (t: number, [a, b, c, d]: number[]) =>
  (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;

// losuje lot od lewej do prawej krawędzi po gładkiej krzywej Béziera.
export function createFlight(screenWidth: number, screenHeight: number): Flight {
  const size = randomBetween(150, 230);
  const maxY = screenHeight - size;

  // punkty leżą blisko wysokości startu, żeby smok nie wznosił się ani nie nurkował zbyt stromo.
  const startY = randomBetween(0, maxY);
  const maxOffset = screenWidth * 0.3;
  const nearStart = () =>
    Math.min(Math.max(startY + randomBetween(-maxOffset, maxOffset), 0), maxY);
  const controlPoints = [startY, nearStart(), nearStart(), nearStart()];

  const progress = Array.from({ length: STEPS + 1 }, (_, i) => i / STEPS);
  const x = progress.map((t) => -size + t * (screenWidth + size));
  const y = progress.map((t) => bezier(t, controlPoints));

  // smok pochyla się zgodnie z kierunkiem lotu.
  const rotation = progress.map((_, i) => {
    const from = Math.max(i - 1, 0);
    const to = Math.min(i + 1, STEPS);
    return `${Math.atan2(y[to] - y[from], x[to] - x[from])}rad`;
  });

  return { size, duration: randomBetween(3200, 4500), progress, x, y, rotation };
}
