import { Series, useVideoConfig } from "remotion";
import { CellApproachSegment } from "./segments/CellApproachSegment";
import { CellInteriorSegment } from "./segments/CellInteriorSegment";
import { TransformationSegment } from "./segments/TransformationSegment";
import { GalaxyFormationSegment } from "./segments/GalaxyFormationSegment";
import { NeomacRevealSegment } from "./segments/NeomacRevealSegment";
import { Music } from "../../components/Music";
import { getDurationInFrames } from "../../config";
import {
  CELL_APPROACH_DURATION,
  CELL_INTERIOR_DURATION,
  TRANSFORMATION_DURATION,
  GALAXY_FORMATION_DURATION,
  NEOMAC_REVEAL_DURATION,
  TOTAL_DURATION,
} from "./config";
import { createComposition } from "../../utils/createComposition";

const NeomacCosmosComposition: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <>
      {/* Ambient music */}
      <Music
        src="audio/sample-music.mp3"
        volume={0.25}
        fadeInSeconds={2}
        fadeOutSeconds={3}
        loop={true}
      />

      <Series>
        <Series.Sequence durationInFrames={getDurationInFrames(CELL_APPROACH_DURATION, fps)}>
          <CellApproachSegment />
        </Series.Sequence>

        <Series.Sequence durationInFrames={getDurationInFrames(CELL_INTERIOR_DURATION, fps)}>
          <CellInteriorSegment />
        </Series.Sequence>

        <Series.Sequence durationInFrames={getDurationInFrames(TRANSFORMATION_DURATION, fps)}>
          <TransformationSegment />
        </Series.Sequence>

        <Series.Sequence durationInFrames={getDurationInFrames(GALAXY_FORMATION_DURATION, fps)}>
          <GalaxyFormationSegment />
        </Series.Sequence>

        <Series.Sequence durationInFrames={getDurationInFrames(NEOMAC_REVEAL_DURATION, fps)}>
          <NeomacRevealSegment />
        </Series.Sequence>
      </Series>
    </>
  );
};

export const NeomacCosmos = createComposition({
  name: "NeomacCosmos",
  component: NeomacCosmosComposition,
  durationInSeconds: TOTAL_DURATION,
  preset: "Landscape-1080p",
});
