import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { generateParticles } from "../particles";

const stars = generateParticles(200, 600);
const nebulaClouds = generateParticles(15, 700);

export const GalaxyFormationSegment: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / durationInFrames;

  // Slow majestic rotation
  const galaxyRotation = interpolate(frame, [0, durationInFrames], [0, 45], {
    extrapolateRight: "clamp",
  });

  // Slight zoom out to reveal the full galaxy
  const zoomOut = interpolate(frame, [0, durationInFrames], [1.3, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });

  // Spiral arm definition increases
  const armStrength = interpolate(progress, [0, 0.5], [0.3, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#020308" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${zoomOut}) rotate(${galaxyRotation}deg)`,
          transformOrigin: "50% 50%",
        }}
      >
        {/* Galaxy core glow */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: `radial-gradient(circle,
              rgba(255, 240, 220, 0.5) 0%,
              rgba(255, 200, 150, 0.3) 20%,
              rgba(180, 120, 255, 0.15) 40%,
              transparent 70%)`,
            transform: "translate(-50%, -50%)",
            filter: "blur(8px)",
          }}
        />

        {/* Inner core bright spot */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,255,255,0.9), rgba(255,220,180,0.4), transparent)",
            transform: "translate(-50%, -50%)",
            filter: "blur(2px)",
          }}
        />

        {/* Spiral arms */}
        {[0, 1, 2].map((arm) => {
          const baseAngle = arm * 120;
          return Array.from({ length: 25 }, (_, i) => {
            const t = i / 25;
            const spiralAngle = baseAngle + t * 200 * armStrength;
            const radius = 30 + t * 380;
            const rad = (spiralAngle * Math.PI) / 180;
            const x = 50 + Math.cos(rad) * radius * 0.04;
            const y = 50 + Math.sin(rad) * radius * 0.035;
            const armWidth = interpolate(t, [0, 0.5, 1], [15, 25, 8]);
            const armOpacity = interpolate(t, [0, 0.3, 1], [0.1, 0.25, 0.05]) * armStrength;

            return (
              <div
                key={`arm${arm}-${i}`}
                style={{
                  position: "absolute",
                  left: `${x}%`,
                  top: `${y}%`,
                  width: armWidth,
                  height: armWidth,
                  borderRadius: "50%",
                  background: `radial-gradient(circle,
                    hsla(${260 + arm * 30 + t * 40}, 60%, 70%, ${armOpacity}),
                    transparent)`,
                  transform: "translate(-50%, -50%)",
                  filter: "blur(4px)",
                }}
              />
            );
          });
        })}

        {/* Nebula clouds */}
        {nebulaClouds.map((cloud) => {
          const time = frame * 0.005 + cloud.delay;
          const x = cloud.x + Math.sin(time) * 2;
          const y = cloud.y + Math.cos(time * 0.7) * 2;
          const cloudOpacity = interpolate(progress, [0, 0.3], [0, cloud.opacity * 0.12], {
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={`nebula-${cloud.id}`}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                width: cloud.size * 30,
                height: cloud.size * 25,
                borderRadius: "50%",
                background: `radial-gradient(ellipse,
                  hsla(${260 + cloud.hue * 2}, 50%, 50%, ${cloudOpacity}),
                  transparent 70%)`,
                transform: "translate(-50%, -50%)",
                filter: "blur(15px)",
              }}
            />
          );
        })}

        {/* Stars */}
        {stars.map((star) => {
          const time = frame * star.orbitSpeed * 0.3 + star.delay;
          const spiralT = (star.x / 100 + star.y / 100) / 2;
          const spiralAngle = spiralT * 300 + galaxyRotation * 0.3;
          const radius = spiralT * 45;
          const rad = (spiralAngle * Math.PI) / 180;

          const x = 50 + Math.cos(rad) * radius + (star.x - 50) * 0.15;
          const y = 50 + Math.sin(rad) * radius * 0.8 + (star.y - 50) * 0.15;

          const twinkle = Math.sin(time * 3 + star.delay * 20) * 0.4 + 0.6;
          const starSize = star.id % 15 === 0 ? star.size * 1.5 : star.size * 0.5;

          const fadeIn = interpolate(frame, [star.delay * 20, star.delay * 20 + 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={star.id}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                width: Math.max(starSize, 1),
                height: Math.max(starSize, 1),
                borderRadius: "50%",
                background:
                  star.id % 8 === 0
                    ? `rgba(180, 200, 255, ${twinkle * fadeIn})`
                    : star.id % 5 === 0
                    ? `rgba(255, 220, 180, ${twinkle * fadeIn * 0.8})`
                    : `rgba(255, 255, 255, ${twinkle * fadeIn * 0.6})`,
                boxShadow:
                  starSize > 3
                    ? `0 0 ${starSize * 2}px rgba(200, 200, 255, ${twinkle * 0.3})`
                    : "none",
                transform: "translate(-50%, -50%)",
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.7) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
