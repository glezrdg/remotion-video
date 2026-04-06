import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { generateParticles } from "../particles";
import { BRAND } from "../config";

const organelles = generateParticles(60, 100);
const floatingBits = generateParticles(30, 200);

export const CellApproachSegment: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / durationInFrames;

  // Continuous zoom into the cell
  const zoom = interpolate(frame, [0, durationInFrames], [1, 8], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateRight: "clamp",
  });

  // Fade in
  const fadeIn = interpolate(frame, [0, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Cell membrane pulse
  const membranePulse = Math.sin(frame * 0.04) * 8;
  const membraneOpacity = interpolate(frame, [0, 60, durationInFrames - 30, durationInFrames], [0, 0.8, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Background color shift from dark to biological green
  const bgR = Math.round(interpolate(progress, [0, 1], [5, 10]));
  const bgG = Math.round(interpolate(progress, [0, 1], [8, 25]));
  const bgB = Math.round(interpolate(progress, [0, 1], [15, 20]));

  return (
    <AbsoluteFill style={{ backgroundColor: `rgb(${bgR},${bgG},${bgB})`, opacity: fadeIn }}>
      {/* Deep space / biological void background */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(${BRAND.teal}, 0.05) 0%, transparent 60%)`,
          transform: `scale(${zoom})`,
          transformOrigin: "50% 50%",
        }}
      >
        {/* Cell membrane - outer ring */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 320 + membranePulse,
            height: 320 + membranePulse,
            borderRadius: "50%",
            border: `2px solid rgba(126, 200, 120, ${membraneOpacity * 0.6})`,
            boxShadow: `
              0 0 30px rgba(126, 200, 120, ${membraneOpacity * 0.2}),
              inset 0 0 40px rgba(78, 205, 196, ${membraneOpacity * 0.15}),
              0 0 60px rgba(42, 157, 143, ${membraneOpacity * 0.1})
            `,
            transform: "translate(-50%, -50%)",
            opacity: membraneOpacity,
          }}
        />

        {/* Second membrane layer */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 340 + membranePulse * 1.2,
            height: 340 + membranePulse * 1.2,
            borderRadius: "50%",
            border: `1px solid rgba(78, 205, 196, ${membraneOpacity * 0.3})`,
            transform: "translate(-50%, -50%)",
            opacity: membraneOpacity * 0.5,
          }}
        />

        {/* Nucleus */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 80 + Math.sin(frame * 0.03) * 5,
            height: 75 + Math.cos(frame * 0.025) * 5,
            borderRadius: "45% 55% 50% 50%",
            background: `radial-gradient(ellipse at 40% 40%, rgba(126, 200, 120, 0.4), rgba(42, 157, 143, 0.2), transparent)`,
            border: `1px solid rgba(126, 200, 120, 0.3)`,
            transform: "translate(-50%, -50%)",
            boxShadow: `0 0 20px rgba(126, 200, 120, 0.2), inset 0 0 15px rgba(78, 205, 196, 0.15)`,
            opacity: membraneOpacity,
          }}
        />

        {/* Organelles - floating particles inside cell */}
        {organelles.map((p) => {
          const time = frame * p.orbitSpeed + p.delay;
          const cx = 50 + (p.x - 50) * 0.25;
          const cy = 50 + (p.y - 50) * 0.25;
          const ox = Math.cos(time + p.angle) * p.orbitRadius;
          const oy = Math.sin(time + p.angle) * p.orbitRadius * 0.7;
          const pulse = Math.sin(frame * 0.05 + p.delay) * 0.3 + 0.7;

          return (
            <div
              key={p.id}
              style={{
                position: "absolute",
                left: `${cx + ox * 0.15}%`,
                top: `${cy + oy * 0.15}%`,
                width: p.size * 1.5,
                height: p.size * 1.5,
                borderRadius: p.id % 3 === 0 ? "50%" : "40% 60% 50% 50%",
                background:
                  p.id % 4 === 0
                    ? `rgba(126, 200, 120, ${p.opacity * pulse * 0.5})`
                    : p.id % 3 === 0
                    ? `rgba(78, 205, 196, ${p.opacity * pulse * 0.4})`
                    : `rgba(42, 157, 143, ${p.opacity * pulse * 0.3})`,
                boxShadow: `0 0 ${p.size * 2}px rgba(126, 200, 120, ${p.opacity * 0.15})`,
                transform: `translate(-50%, -50%)`,
              }}
            />
          );
        })}

        {/* Cytoplasm strands - connecting lines */}
        {floatingBits.slice(0, 12).map((p, i) => {
          const time = frame * 0.015 + p.delay;
          const x1 = 45 + Math.cos(time + i) * 8;
          const y1 = 45 + Math.sin(time + i * 1.3) * 8;
          const len = 30 + p.size * 8;
          const angle = time * 20 + p.angle * 57.3;

          return (
            <div
              key={`strand-${i}`}
              style={{
                position: "absolute",
                left: `${x1}%`,
                top: `${y1}%`,
                width: len,
                height: 1,
                background: `linear-gradient(90deg, transparent, rgba(78, 205, 196, 0.15), transparent)`,
                transform: `rotate(${angle}deg)`,
                transformOrigin: "0% 50%",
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
