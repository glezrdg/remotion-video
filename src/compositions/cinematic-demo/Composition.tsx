import { Series, useVideoConfig } from "remotion";
import { ColdOpenSegment } from "./segments/ColdOpenSegment";
import { TitleSegment } from "./segments/TitleSegment";
import { ProblemSegment } from "./segments/ProblemSegment";
import { SolutionDiagramSegment } from "./segments/SolutionDiagramSegment";
import { CodeRevealSegment } from "./segments/CodeRevealSegment";
import { BRollSegment } from "./segments/BRollSegment";
import { FinaleSegment } from "./segments/FinaleSegment";
import { Music } from "../../components/Music";
import { getDurationInFrames } from "../../config";
import {
  COLD_OPEN_DURATION,
  TITLE_DURATION,
  PROBLEM_DURATION,
  SOLUTION_DIAGRAM_DURATION,
  CODE_REVEAL_DURATION,
  BROLL_DURATION,
  FINALE_DURATION,
  TOTAL_DURATION,
} from "./config";
import { createComposition } from "../../utils/createComposition";

const CinematicDemoComposition: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <>
      {/* Background music across entire video */}
      <Music
        src="audio/sample-music.mp3"
        volume={0.3}
        fadeInSeconds={2}
        fadeOutSeconds={3}
        loop={true}
      />

      <Series>
        <Series.Sequence durationInFrames={getDurationInFrames(COLD_OPEN_DURATION, fps)}>
          <ColdOpenSegment />
        </Series.Sequence>

        <Series.Sequence durationInFrames={getDurationInFrames(TITLE_DURATION, fps)}>
          <TitleSegment />
        </Series.Sequence>

        <Series.Sequence durationInFrames={getDurationInFrames(PROBLEM_DURATION, fps)}>
          <ProblemSegment />
        </Series.Sequence>

        <Series.Sequence durationInFrames={getDurationInFrames(SOLUTION_DIAGRAM_DURATION, fps)}>
          <SolutionDiagramSegment />
        </Series.Sequence>

        <Series.Sequence durationInFrames={getDurationInFrames(CODE_REVEAL_DURATION, fps)}>
          <CodeRevealSegment />
        </Series.Sequence>

        <Series.Sequence durationInFrames={getDurationInFrames(BROLL_DURATION, fps)}>
          <BRollSegment />
        </Series.Sequence>

        <Series.Sequence durationInFrames={getDurationInFrames(FINALE_DURATION, fps)}>
          <FinaleSegment />
        </Series.Sequence>
      </Series>
    </>
  );
};

export const CinematicDemo = createComposition({
  name: "CinematicDemo",
  component: CinematicDemoComposition,
  durationInSeconds: TOTAL_DURATION,
  preset: "Landscape-1080p",
});
