import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { DiagramSlide } from "../../../components/DiagramSlide";
import { CONTENT } from "../content";

export const SolutionDiagramSegment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Entrance
  const fadeIn = interpolate(frame, [0, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scale = spring({
    frame,
    fps,
    from: 0.9,
    to: 1,
    config: { damping: 20, mass: 0.8, stiffness: 80 },
  });

  // Header
  const headerOpacity = interpolate(frame, [10, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Label that appears after diagram
  const labelOpacity = interpolate(frame, [120, 150], [0, 1], {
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
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: fadeIn * fadeOut }}>
      {/* Background glow */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(6, 182, 212, 0.08) 0%, transparent 60%)",
        }}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 50,
          left: 0,
          right: 0,
          opacity: headerOpacity,
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 24,
            color: "rgba(6, 182, 212, 0.8)",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            fontWeight: 300,
          }}
        >
          The Solution
        </p>
      </div>

      {/* Diagram with scale animation */}
      <div
        style={{
          transform: `scale(${scale})`,
          width: "100%",
          height: "100%",
        }}
      >
        <DiagramSlide
          title=""
          type="d2"
          diagram={CONTENT.solutionDiagram}
          sketch={false}
          className="bg-transparent"
        />
      </div>

      {/* Bottom label */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 0,
          right: 0,
          opacity: labelOpacity,
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 22,
            color: "rgba(255,255,255,0.4)",
            fontWeight: 300,
            letterSpacing: "0.2em",
          }}
        >
          AUTONOMOUS DEVELOPMENT CYCLE
        </p>
      </div>
    </AbsoluteFill>
  );
};
