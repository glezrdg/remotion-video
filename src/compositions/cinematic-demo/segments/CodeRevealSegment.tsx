import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { CodeSlide } from "../../../components/CodeSlide";
import { CONTENT } from "../content";

export const CodeRevealSegment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Entrance
  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Perspective tilt effect
  const rotateX = spring({
    frame,
    fps,
    from: 8,
    to: 0,
    config: { damping: 25, mass: 1, stiffness: 60 },
  });

  const scale = spring({
    frame,
    fps,
    from: 0.95,
    to: 1,
    config: { damping: 20, mass: 0.8, stiffness: 80 },
  });

  // Label badge
  const badgeOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Exit
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a", opacity: fadeIn * fadeOut }}>
      {/* Background gradient */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 70% 30%, rgba(124, 58, 237, 0.1) 0%, transparent 50%), radial-gradient(ellipse at 30% 70%, rgba(6, 182, 212, 0.08) 0%, transparent 50%)",
        }}
      />

      {/* Badge */}
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 80,
          opacity: badgeOpacity,
          zIndex: 10,
        }}
      >
        <div
          style={{
            padding: "8px 20px",
            borderRadius: 20,
            background: "rgba(124, 58, 237, 0.2)",
            border: "1px solid rgba(124, 58, 237, 0.4)",
          }}
        >
          <span
            style={{
              color: "rgba(196, 181, 253, 0.9)",
              fontSize: 16,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            Live Code
          </span>
        </div>
      </div>

      {/* Code with perspective */}
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `perspective(1200px) rotateX(${rotateX}deg) scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        <CodeSlide
          code={CONTENT.codeExample}
          language="typescript"
          theme="github-dark"
          showLineNumbers={true}
          animatedHighlights={[
            { timeInSeconds: 0, lines: "1-3" },
            { timeInSeconds: 2, lines: "5-6" },
            { timeInSeconds: 4, lines: "8-18" },
            { timeInSeconds: 6, lines: "22-25" },
          ]}
          className="bg-transparent"
        />
      </div>
    </AbsoluteFill>
  );
};
