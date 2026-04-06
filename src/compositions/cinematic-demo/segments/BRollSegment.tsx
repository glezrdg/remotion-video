import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRollVideo } from "../../../components/BRollVideo";

export const BRollSegment: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Entrance
  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Overlay text
  const textOpacity = interpolate(frame, [60, 90], [0, 1], {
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
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      {/* B-Roll with slow zoom */}
      <BRollVideo
        filename="videos/robot_nature.mp4"
        startTime={0}
        zoomStart={1}
        zoomEnd={1.15}
        playbackRate={0.7}
      />

      {/* Dark overlay for text */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      {/* Overlay text */}
      <AbsoluteFill className="flex items-end justify-start" style={{ padding: "0 120px 100px" }}>
        <div style={{ opacity: textOpacity }}>
          <p
            style={{
              fontSize: 24,
              color: "rgba(6, 182, 212, 0.8)",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              fontWeight: 300,
              marginBottom: 12,
            }}
          >
            Powered by AI
          </p>
          <h2
            style={{
              fontSize: 56,
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.2,
              fontFamily: "'Inter', sans-serif",
            }}
          >
            From idea to production
            <br />
            <span style={{ color: "rgba(124, 58, 237, 0.9)" }}>in minutes.</span>
          </h2>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
