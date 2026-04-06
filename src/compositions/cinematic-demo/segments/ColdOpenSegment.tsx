import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
  Easing,
} from "remotion";
import { CONTENT } from "../content";

export const ColdOpenSegment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Cinematic fade from black
  const fadeIn = interpolate(frame, [0, 60], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Text reveal with typewriter-like spring
  const textScale = spring({
    frame: frame - 30,
    fps,
    from: 0.8,
    to: 1,
    config: { damping: 15, mass: 0.8, stiffness: 80 },
  });

  const textOpacity = interpolate(frame, [20, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle breathing glow animation
  const glowIntensity = interpolate(
    frame,
    [0, durationInFrames / 2, durationInFrames],
    [0, 30, 15],
    { extrapolateRight: "clamp" }
  );

  // Exit fade
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 40, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Cinematic letterbox bars
  const letterboxHeight = interpolate(frame, [0, 90], [120, 60], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Particle/scan line effect position
  const scanLineY = interpolate(frame, [0, durationInFrames], [-10, 110], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        opacity: fadeIn * fadeOut,
      }}
    >
      {/* Gradient background */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(124, 58, 237, 0.15) 0%, rgba(0,0,0,1) 70%)",
        }}
      />

      {/* Scan line effect */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: `${scanLineY}%`,
          height: 2,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(6,182,212,0.3) 50%, transparent 100%)",
          filter: `blur(1px)`,
        }}
      />

      {/* Main text */}
      <AbsoluteFill className="flex items-center justify-center">
        <div
          style={{
            opacity: textOpacity,
            transform: `scale(${textScale})`,
            textShadow: `0 0 ${glowIntensity}px rgba(124, 58, 237, 0.8), 0 0 ${glowIntensity * 2}px rgba(6, 182, 212, 0.4)`,
          }}
        >
          <h1
            style={{
              fontSize: 72,
              fontWeight: 300,
              color: "#fff",
              letterSpacing: "0.15em",
              fontFamily: "'Inter', sans-serif",
              textAlign: "center",
            }}
          >
            {CONTENT.coldOpen}
          </h1>
        </div>
      </AbsoluteFill>

      {/* Cinematic letterbox bars */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: letterboxHeight,
          background: "#000",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: letterboxHeight,
          background: "#000",
        }}
      />
    </AbsoluteFill>
  );
};
