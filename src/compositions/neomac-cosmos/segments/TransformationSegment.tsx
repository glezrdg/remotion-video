import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { generateParticles } from "../particles";

const particles = generateParticles(120, 500);

export const TransformationSegment: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / durationInFrames;

  // The big morphing transition
  const morphProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: "clamp",
  });

  // Flash at the midpoint
  const flashOpacity = interpolate(
    frame,
    [durationInFrames * 0.4, durationInFrames * 0.5, durationInFrames * 0.6],
    [0, 0.8, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Expansion burst
  const burstScale = interpolate(
    frame,
    [durationInFrames * 0.45, durationInFrames * 0.7],
    [0.5, 3],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  // Color shift: bio green → cosmic purple
  const hueShift = interpolate(progress, [0, 0.5, 1], [140, 200, 270]);

  // Particle scatter radius increases
  const scatterMultiplier = interpolate(
    frame,
    [durationInFrames * 0.4, durationInFrames],
    [0.3, 1.5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) }
  );

  // Rotation acceleration
  const rotSpeed = interpolate(progress, [0, 0.5, 1], [0, 30, 80]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#030508" }}>
      {/* Central morphing glow */}
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(ellipse at 50% 50%,
              hsla(${hueShift}, 70%, 50%, ${0.15 + morphProgress * 0.1}) 0%,
              hsla(${hueShift + 30}, 60%, 30%, 0.05) 30%,
              transparent 60%)
          `,
          transform: `scale(${burstScale}) rotate(${rotSpeed}deg)`,
          transformOrigin: "50% 50%",
        }}
      />

      {/* Spiral arms forming */}
      {[0, 1, 2, 3].map((arm) => {
        const armAngle = arm * 90 + rotSpeed * 0.5;
        const armOpacity = interpolate(progress, [0.4, 0.7], [0, 0.3], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={`arm-${arm}`}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 600,
              height: 4,
              background: `linear-gradient(90deg,
                hsla(${hueShift + arm * 15}, 70%, 60%, ${armOpacity}),
                hsla(${hueShift + arm * 15 + 40}, 60%, 50%, ${armOpacity * 0.5}),
                transparent)`,
              transform: `translate(-10%, -50%) rotate(${armAngle}deg)`,
              transformOrigin: "0% 50%",
              filter: "blur(3px)",
            }}
          />
        );
      })}

      {/* Particles morphing from organelles to stars */}
      {particles.map((p) => {
        const time = frame * p.orbitSpeed + p.delay;

        // Before transformation: clustered near center (cell)
        // After: scattered outward (galaxy)
        const cellX = 50 + (p.x - 50) * 0.2 + Math.cos(time) * p.orbitRadius * 0.2;
        const cellY = 50 + (p.y - 50) * 0.2 + Math.sin(time) * p.orbitRadius * 0.2;

        const galaxyX = 50 + (p.x - 50) * scatterMultiplier + Math.cos(time + p.angle) * p.orbitRadius * 0.4;
        const galaxyY = 50 + (p.y - 50) * scatterMultiplier + Math.sin(time + p.angle) * p.orbitRadius * 0.4;

        const x = interpolate(morphProgress, [0, 0.5, 1], [cellX, cellX, galaxyX]);
        const y = interpolate(morphProgress, [0, 0.5, 1], [cellY, cellY, galaxyY]);

        // Color morphs from green to white/purple
        const particleHue = interpolate(morphProgress, [0, 1], [140 + p.hue * 0.5, 250 + p.hue]);
        const particleSat = interpolate(morphProgress, [0, 0.5, 1], [60, 30, 50]);
        const particleLit = interpolate(morphProgress, [0, 0.5, 1], [50, 90, 70]);

        const size = interpolate(morphProgress, [0, 0.5, 1], [p.size * 1.2, p.size * 0.5, p.size * (p.id % 5 === 0 ? 2 : 0.8)]);

        const twinkle = morphProgress > 0.6 ? Math.sin(frame * 0.1 + p.delay * 10) * 0.3 + 0.7 : 1;

        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: `${y}%`,
              width: Math.max(size, 1),
              height: Math.max(size, 1),
              borderRadius: "50%",
              background: `hsla(${particleHue}, ${particleSat}%, ${particleLit}%, ${p.opacity * twinkle})`,
              boxShadow: morphProgress > 0.5
                ? `0 0 ${size * 2}px hsla(${particleHue}, 70%, 70%, ${p.opacity * 0.3})`
                : "none",
              transform: "translate(-50%, -50%)",
            }}
          />
        );
      })}

      {/* Central flash */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,${flashOpacity}), transparent 40%)`,
        }}
      />

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 50%, transparent 25%, rgba(0,0,0,0.85) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
