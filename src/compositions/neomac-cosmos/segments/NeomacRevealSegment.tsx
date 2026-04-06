import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
  Img,
  staticFile,
} from "remotion";
import { generateParticles } from "../particles";
import { BRAND } from "../config";

const bgStars = generateParticles(150, 800);

export const NeomacRevealSegment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Galaxy still slowly rotating in background
  const bgRotation = interpolate(frame, [0, durationInFrames], [45, 60], {
    extrapolateRight: "clamp",
  });

  // Logo entrance - emerge from the galaxy center
  const logoScale = spring({
    frame: frame - 30,
    fps,
    from: 0,
    to: 1,
    config: { damping: 14, mass: 0.8, stiffness: 70 },
  });

  const logoOpacity = interpolate(frame, [25, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Logo glow pulse
  const glowPulse = Math.sin(frame * 0.04) * 10 + 25;

  // Tagline entrance
  const taglineOpacity = interpolate(frame, [80, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const taglineY = spring({
    frame: frame - 80,
    fps,
    from: 25,
    to: 0,
    config: { damping: 20, mass: 0.6, stiffness: 100 },
  });

  // Ring expansion around logo
  const ringScale = spring({
    frame: frame - 40,
    fps,
    from: 0.3,
    to: 1,
    config: { damping: 18, mass: 1, stiffness: 50 },
  });

  const ringOpacity = interpolate(frame, [40, 70, durationInFrames - 30, durationInFrames], [0, 0.5, 0.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Second ring
  const ring2Scale = spring({
    frame: frame - 55,
    fps,
    from: 0.2,
    to: 1.3,
    config: { damping: 22, mass: 1.2, stiffness: 40 },
  });

  // Final fade
  const fadeOut = interpolate(frame, [durationInFrames - 40, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Particle convergence lines toward logo
  const convergenceOpacity = interpolate(frame, [15, 45, 70, 90], [0, 0.4, 0.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#020308", opacity: fadeOut }}>
      {/* Background stars still visible */}
      <AbsoluteFill
        style={{
          transform: `rotate(${bgRotation}deg)`,
          transformOrigin: "50% 50%",
        }}
      >
        {bgStars.map((star) => {
          const twinkle = Math.sin(frame * 0.08 + star.delay * 10) * 0.3 + 0.7;
          return (
            <div
              key={star.id}
              style={{
                position: "absolute",
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.size * 0.5,
                height: star.size * 0.5,
                borderRadius: "50%",
                background: `rgba(255,255,255,${twinkle * star.opacity * 0.4})`,
                transform: "translate(-50%, -50%)",
              }}
            />
          );
        })}

        {/* Residual galaxy glow */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "45%",
            width: 500,
            height: 300,
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(140,100,255,0.06), transparent 70%)",
            transform: "translate(-50%, -50%)",
            filter: "blur(20px)",
          }}
        />
      </AbsoluteFill>

      {/* Convergence light rays */}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = i * 30;
        return (
          <div
            key={`ray-${i}`}
            style={{
              position: "absolute",
              left: "50%",
              top: "42%",
              width: 800,
              height: 1,
              background: `linear-gradient(90deg, transparent, rgba(126, 200, 120, ${convergenceOpacity * 0.3}), transparent)`,
              transform: `translate(-50%, -50%) rotate(${angle}deg)`,
              transformOrigin: "50% 50%",
            }}
          />
        );
      })}

      {/* Expanding rings */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "42%",
          width: 300,
          height: 300,
          borderRadius: "50%",
          border: `1px solid rgba(126, 200, 120, ${ringOpacity})`,
          transform: `translate(-50%, -50%) scale(${ringScale})`,
          boxShadow: `0 0 20px rgba(126, 200, 120, ${ringOpacity * 0.3})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "42%",
          width: 300,
          height: 300,
          borderRadius: "50%",
          border: `1px solid rgba(78, 205, 196, ${ringOpacity * 0.4})`,
          transform: `translate(-50%, -50%) scale(${ring2Scale})`,
        }}
      />

      {/* Neomac Logo */}
      <AbsoluteFill className="flex flex-col items-center justify-center" style={{ paddingBottom: 40 }}>
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
            filter: `drop-shadow(0 0 ${glowPulse}px rgba(126, 200, 120, 0.4)) drop-shadow(0 0 ${glowPulse * 2}px rgba(78, 205, 196, 0.2))`,
          }}
        >
          <Img
            src={staticFile("images/neomac-logo.png")}
            style={{
              width: 380,
              height: "auto",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Tagline */}
        <div
          style={{
            opacity: taglineOpacity,
            transform: `translateY(${taglineY}px)`,
            marginTop: 30,
          }}
        >
          <p
            style={{
              fontSize: 22,
              color: "rgba(255,255,255,0.6)",
              letterSpacing: "0.5em",
              textTransform: "uppercase",
              fontWeight: 200,
              textAlign: "center",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            From the smallest spark
          </p>
          <p
            style={{
              fontSize: 22,
              color: BRAND.teal,
              letterSpacing: "0.5em",
              textTransform: "uppercase",
              fontWeight: 400,
              textAlign: "center",
              fontFamily: "'Inter', sans-serif",
              marginTop: 8,
            }}
          >
            to infinite scale
          </p>
        </div>
      </AbsoluteFill>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 50%, transparent 35%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
