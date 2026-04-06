// Deterministic pseudo-random for consistent renders
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  angle: number;
  opacity: number;
  hue: number;
  delay: number;
  orbitRadius: number;
  orbitSpeed: number;
}

export function generateParticles(count: number, seed: number = 42): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: seededRandom(seed + i * 7) * 100,
    y: seededRandom(seed + i * 13) * 100,
    size: seededRandom(seed + i * 3) * 6 + 1,
    speed: seededRandom(seed + i * 17) * 2 + 0.5,
    angle: seededRandom(seed + i * 23) * Math.PI * 2,
    opacity: seededRandom(seed + i * 31) * 0.7 + 0.3,
    hue: seededRandom(seed + i * 37) * 60,
    delay: seededRandom(seed + i * 41) * 3,
    orbitRadius: seededRandom(seed + i * 47) * 15 + 5,
    orbitSpeed: seededRandom(seed + i * 53) * 0.03 + 0.01,
  }));
}
