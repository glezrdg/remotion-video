import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { generateParticles } from "../particles";

const dnaParticles = generateParticles(80, 300);
const ribosomes = generateParticles(25, 400);

export const CellInteriorSegment: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // Continue zooming deeper
  const zoom = interpolate(frame, [0, durationInFrames], [1, 4], {
    easing: Easing.inOut(Easing.quad),
    extrapolateRight: "clamp",
  });

  // Rotation of the whole interior slowly
  const rotation = interpolate(frame, [0, durationInFrames], [0, 15], {
    extrapolateRight: "clamp",
  });

  // DNA helix vertical position
  const helixScroll = interpolate(frame, [0, durationInFrames], [0, -200], {
    extrapolateRight: "clamp",
  });

  // Color transition - biological to more cosmic
  const cosmicProgress = frame / durationInFrames;
  const cosmicBlend = interpolate(cosmicProgress, [0, 1], [0, 0.4]);

  // Exit
  const fadeOut = interpolate(frame, [durationInFrames - 20, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#050a0f", opacity: fadeOut }}>
      <AbsoluteFill
        style={{
          transform: `scale(${zoom}) rotate(${rotation}deg)`,
          transformOrigin: "50% 50%",
        }}
      >
        {/* Interior glow */}
        <AbsoluteFill
          style={{
            background: `
              radial-gradient(ellipse at 40% 35%, rgba(126, 200, 120, ${0.12 - cosmicBlend * 0.1}) 0%, transparent 40%),
              radial-gradient(ellipse at 60% 65%, rgba(78, 205, 196, ${0.1 - cosmicBlend * 0.05}) 0%, transparent 35%),
              radial-gradient(ellipse at 50% 50%, rgba(100, 50, 200, ${cosmicBlend * 0.15}) 0%, transparent 50%)
            `,
          }}
        />

        {/* DNA double helix - left strand */}
        {Array.from({ length: 30 }, (_, i) => {
          const yBase = i * 25 + helixScroll;
          const xLeft = 50 + Math.sin(i * 0.6 + frame * 0.02) * 12;
          const xRight = 50 + Math.sin(i * 0.6 + frame * 0.02 + Math.PI) * 12;
          const depthLeft = Math.cos(i * 0.6 + frame * 0.02);
          const depthRight = Math.cos(i * 0.6 + frame * 0.02 + Math.PI);
          const bioColor = `rgba(126, 200, 120, ${0.3 + depthLeft * 0.3})`;
          const cosmicColor = `rgba(140, 100, 255, ${0.3 + depthLeft * 0.3})`;

          return (
            <div key={`helix-${i}`}>
              {/* Left strand node */}
              <div
                style={{
                  position: "absolute",
                  left: `${xLeft}%`,
                  top: `${yBase}px`,
                  width: 5 + depthLeft * 2,
                  height: 5 + depthLeft * 2,
                  borderRadius: "50%",
                  background: cosmicBlend < 0.2 ? bioColor : cosmicColor,
                  boxShadow: `0 0 8px ${cosmicBlend < 0.2 ? bioColor : cosmicColor}`,
                  transform: "translate(-50%, -50%)",
                  zIndex: depthLeft > 0 ? 2 : 0,
                }}
              />
              {/* Right strand node */}
              <div
                style={{
                  position: "absolute",
                  left: `${xRight}%`,
                  top: `${yBase}px`,
                  width: 5 + depthRight * 2,
                  height: 5 + depthRight * 2,
                  borderRadius: "50%",
                  background: `rgba(78, 205, 196, ${0.3 + depthRight * 0.3})`,
                  boxShadow: `0 0 8px rgba(78, 205, 196, ${0.2 + depthRight * 0.2})`,
                  transform: "translate(-50%, -50%)",
                  zIndex: depthRight > 0 ? 2 : 0,
                }}
              />
              {/* Connecting rung */}
              {i % 2 === 0 && (
                <div
                  style={{
                    position: "absolute",
                    left: `${Math.min(xLeft, xRight)}%`,
                    top: `${yBase}px`,
                    width: `${Math.abs(xLeft - xRight)}%`,
                    height: 1,
                    background: `linear-gradient(90deg, rgba(126,200,120,0.15), rgba(78,205,196,0.25), rgba(126,200,120,0.15))`,
                    transform: "translateY(-50%)",
                  }}
                />
              )}
            </div>
          );
        })}

        {/* Ribosomes / small floating bodies */}
        {ribosomes.map((p) => {
          const time = frame * p.orbitSpeed * 0.8;
          const x = p.x + Math.cos(time + p.angle) * p.orbitRadius * 0.3;
          const y = p.y + Math.sin(time + p.angle) * p.orbitRadius * 0.3;
          const pulse = Math.sin(frame * 0.06 + p.delay) * 0.4 + 0.6;

          return (
            <div
              key={p.id}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                width: p.size * 2,
                height: p.size * 2,
                borderRadius: "50%",
                background: `radial-gradient(circle, rgba(78, 205, 196, ${pulse * 0.4}), transparent)`,
                transform: "translate(-50%, -50%)",
              }}
            />
          );
        })}

        {/* Floating molecular structures */}
        {dnaParticles.slice(0, 15).map((p, i) => {
          const time = frame * 0.01 + p.delay;
          const x = p.x + Math.sin(time) * 3;
          const y = p.y + Math.cos(time * 0.7) * 3;

          return (
            <div
              key={`mol-${i}`}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                width: p.size * 0.8,
                height: p.size * 0.8,
                borderRadius: "50%",
                background: `rgba(255, 255, 255, ${p.opacity * 0.08})`,
                transform: "translate(-50%, -50%)",
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Vignette deepens */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 50%, transparent 20%, rgba(0,0,0,0.8) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
