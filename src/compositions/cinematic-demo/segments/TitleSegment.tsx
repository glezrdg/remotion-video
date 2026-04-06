import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { CONTENT } from "../content";

export const TitleSegment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Staggered line reveals
  const line1Opacity = interpolate(frame, [10, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line1Y = spring({
    frame: frame - 10,
    fps,
    from: 40,
    to: 0,
    config: { damping: 20, mass: 0.6, stiffness: 100 },
  });

  const line2Opacity = interpolate(frame, [35, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Y = spring({
    frame: frame - 35,
    fps,
    from: 40,
    to: 0,
    config: { damping: 20, mass: 0.6, stiffness: 100 },
  });

  // Subtitle
  const subtitleOpacity = interpolate(frame, [70, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Decorative line expanding
  const lineWidth = spring({
    frame: frame - 60,
    fps,
    from: 0,
    to: 400,
    config: { damping: 18, mass: 0.5, stiffness: 80 },
  });

  // Exit
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Background animated gradient
  const gradientPos = interpolate(frame, [0, durationInFrames], [30, 70], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        opacity: fadeOut,
      }}
    >
      {/* Animated gradient background */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at ${gradientPos}% 40%, rgba(124, 58, 237, 0.2) 0%, transparent 50%), radial-gradient(ellipse at ${100 - gradientPos}% 60%, rgba(6, 182, 212, 0.15) 0%, transparent 50%)`,
        }}
      />

      {/* Grid overlay */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <AbsoluteFill className="flex flex-col items-center justify-center">
        {/* Title lines */}
        {CONTENT.title.split("\n").map((line, i) => (
          <div
            key={i}
            style={{
              opacity: i === 0 ? line1Opacity : line2Opacity,
              transform: `translateY(${i === 0 ? line1Y : line2Y}px)`,
            }}
          >
            <h1
              style={{
                fontSize: i === 0 ? 100 : 110,
                fontWeight: i === 0 ? 200 : 800,
                color: "#fff",
                letterSpacing: i === 0 ? "0.3em" : "0.05em",
                lineHeight: 1.1,
                textAlign: "center",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {line}
            </h1>
          </div>
        ))}

        {/* Decorative line */}
        <div
          style={{
            width: lineWidth,
            height: 2,
            background:
              "linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.8), rgba(124, 58, 237, 0.8), transparent)",
            marginTop: 30,
            marginBottom: 20,
          }}
        />

        {/* Subtitle */}
        <div style={{ opacity: subtitleOpacity }}>
          <p
            style={{
              fontSize: 32,
              color: "rgba(6, 182, 212, 0.9)",
              letterSpacing: "0.5em",
              textTransform: "uppercase",
              fontWeight: 300,
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {CONTENT.subtitle}
          </p>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
