import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { CONTENT } from "../content";

export const FinaleSegment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Entrance
  const fadeIn = interpolate(frame, [0, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Text staggered animation
  const lines = CONTENT.finale.split("\n");
  const line1Opacity = interpolate(frame, [20, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line1Scale = spring({
    frame: frame - 20,
    fps,
    from: 0.85,
    to: 1,
    config: { damping: 18, mass: 0.6, stiffness: 90 },
  });

  const line2Opacity = interpolate(frame, [55, 85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Scale = spring({
    frame: frame - 55,
    fps,
    from: 0.85,
    to: 1,
    config: { damping: 18, mass: 0.6, stiffness: 90 },
  });

  // Glow pulse
  const glowSize = interpolate(
    frame % 90,
    [0, 45, 90],
    [20, 40, 20]
  );

  // Gradient rotation
  const gradientAngle = interpolate(frame, [0, durationInFrames], [0, 360], {
    extrapolateRight: "clamp",
  });

  // Final fade to black
  const endFade = interpolate(
    frame,
    [durationInFrames - 50, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: fadeIn * endFade }}>
      {/* Rotating gradient background */}
      <AbsoluteFill
        style={{
          background: `conic-gradient(from ${gradientAngle}deg at 50% 50%, rgba(124, 58, 237, 0.15), rgba(6, 182, 212, 0.1), rgba(124, 58, 237, 0.05), rgba(6, 182, 212, 0.15), rgba(124, 58, 237, 0.15))`,
        }}
      />

      {/* Center content */}
      <AbsoluteFill className="flex flex-col items-center justify-center gap-4">
        <div
          style={{
            opacity: line1Opacity,
            transform: `scale(${line1Scale})`,
            textShadow: `0 0 ${glowSize}px rgba(124, 58, 237, 0.6)`,
          }}
        >
          <h1
            style={{
              fontSize: 80,
              fontWeight: 800,
              color: "#fff",
              textAlign: "center",
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            {lines[0]}
          </h1>
        </div>

        <div
          style={{
            opacity: line2Opacity,
            transform: `scale(${line2Scale})`,
            textShadow: `0 0 ${glowSize}px rgba(6, 182, 212, 0.5)`,
          }}
        >
          <h2
            style={{
              fontSize: 48,
              fontWeight: 300,
              color: "rgba(6, 182, 212, 0.9)",
              textAlign: "center",
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "0.2em",
            }}
          >
            {lines[1]}
          </h2>
        </div>
      </AbsoluteFill>

      {/* Bottom decorative dots */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 12,
          opacity: line2Opacity * 0.5,
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor:
                i === 1
                  ? "rgba(124, 58, 237, 0.8)"
                  : "rgba(255,255,255,0.3)",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
