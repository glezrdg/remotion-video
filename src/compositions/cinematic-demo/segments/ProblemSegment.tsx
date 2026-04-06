import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
  Easing,
} from "remotion";
import { CONTENT } from "../content";

export const ProblemSegment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Dramatic entrance
  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Header animation
  const headerOpacity = interpolate(frame, [15, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headerX = spring({
    frame: frame - 15,
    fps,
    from: -80,
    to: 0,
    config: { damping: 18, mass: 0.7, stiffness: 90 },
  });

  // "70%" stat counter animation
  const statValue = Math.min(
    70,
    Math.round(
      interpolate(frame, [50, 120], [0, 70], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    )
  );

  const statOpacity = interpolate(frame, [45, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Text reveal
  const textOpacity = interpolate(frame, [90, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textY = spring({
    frame: frame - 90,
    fps,
    from: 30,
    to: 0,
    config: { damping: 20, mass: 0.5, stiffness: 100 },
  });

  // Progress bar animation
  const barWidth = interpolate(frame, [50, 150], [0, 70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Pulsing red accent
  const pulseOpacity = interpolate(
    frame % 60,
    [0, 30, 60],
    [0.4, 0.8, 0.4]
  );

  // Exit
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: fadeIn * fadeOut }}>
      {/* Dark gradient bg */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(220, 38, 38, 0.1) 0%, transparent 60%)",
        }}
      />

      <AbsoluteFill className="flex flex-col justify-center" style={{ padding: "0 120px" }}>
        {/* Header with red accent */}
        <div
          style={{
            opacity: headerOpacity,
            transform: `translateX(${headerX}px)`,
            marginBottom: 50,
          }}
        >
          <div
            style={{
              width: 80,
              height: 4,
              backgroundColor: `rgba(220, 38, 38, ${pulseOpacity})`,
              marginBottom: 20,
            }}
          />
          <h2
            style={{
              fontSize: 72,
              fontWeight: 800,
              color: "#fff",
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            {CONTENT.problem.header}
          </h2>
        </div>

        {/* Stat counter */}
        <div style={{ opacity: statOpacity, marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <span
              style={{
                fontSize: 140,
                fontWeight: 900,
                color: "rgba(220, 38, 38, 0.9)",
                fontFamily: "'Inter', sans-serif",
                lineHeight: 1,
              }}
            >
              {statValue}%
            </span>
            <span
              style={{
                fontSize: 28,
                color: "rgba(255,255,255,0.5)",
                fontWeight: 300,
              }}
            >
              of developer time
            </span>
          </div>

          {/* Progress bar */}
          <div
            style={{
              width: "100%",
              height: 6,
              backgroundColor: "rgba(255,255,255,0.1)",
              borderRadius: 3,
              marginTop: 16,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${barWidth}%`,
                height: "100%",
                background:
                  "linear-gradient(90deg, rgba(220, 38, 38, 0.8), rgba(220, 38, 38, 0.4))",
                borderRadius: 3,
              }}
            />
          </div>
        </div>

        {/* Description text */}
        <div
          style={{
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
          }}
        >
          <p
            style={{
              fontSize: 32,
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.6,
              maxWidth: 800,
              fontWeight: 300,
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {CONTENT.problem.text}
          </p>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
