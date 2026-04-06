---
name: product-knowledge
description: Ensures correct usage of Remotion APIs, component props, and patterns. Prevents outdated or non-existent API calls. Use this before building or debugging Remotion compositions.
---

This skill provides verified, current knowledge about the Remotion framework and this project's component library to prevent errors from outdated or incorrect API usage.

## Remotion Core API (v4.0+)

### Composition Setup
- `<Composition>` requires: `id`, `component`, `durationInFrames`, `fps`, `width`, `height`
- `<Series>` auto-sequences children. Each `<Series.Sequence>` needs `durationInFrames`
- `<Sequence>` for manual positioning with `from` (frame number) and optional `durationInFrames`
- `<TransitionSeries>` for fade/wipe transitions between sequences

### Animation Primitives
- `useCurrentFrame()` - returns current frame number (0-indexed)
- `useVideoConfig()` - returns `{ fps, durationInFrames, width, height }`
- `interpolate(frame, inputRange, outputRange, options)` - always use `extrapolateLeft: "clamp"` and `extrapolateRight: "clamp"` to prevent values going beyond range
- `spring({ frame, fps, from, to, config })` - config: `{ damping, mass, stiffness }`
- `Easing.inOut(Easing.ease)`, `Easing.out(Easing.cubic)`, etc.

### Media Components
- `<Video>` for standard video playback
- `<OffthreadVideo>` for rendering (better performance, use for final renders)
- `<Audio>` for audio playback with `volume` prop (can be a function of frame)
- `<Img>` instead of `<img>` for Remotion-compatible images
- `staticFile("path")` to reference files in `/public` folder
- Always preload media: `preloadVideo()`, `preloadAudio()`, `preloadImage()` from `@remotion/preload`

### Rendering
- `delayRender(label)` / `continueRender(handle)` for async operations
- `cancelRender(error)` for error handling in async rendering

## This Project's Components

### Available Components (import from `../../components/` or `../../../components/`)
| Component | Required Props | Optional Props |
|-----------|---------------|----------------|
| `TitleSlide` | `title: string` | `className` |
| `ContentSlide` | `header: string, content: string` | `className` |
| `CodeSlide` | `code: string, language: string` | `title, theme, showLineNumbers, highlightLines, animatedHighlights, className` |
| `Code` | `code: string, language: string` | `theme, showLineNumbers, highlightLines` |
| `DiagramSlide` | `type: "mermaid"\|"d2", diagram: string` | `title, theme, sketch, className` |
| `VideoSlide` | `filename: string` | `startTime, endTime` |
| `BRollVideo` | `filename: string, startTime: number` | `endTime, zoomStart, zoomEnd, playbackRate` |
| `ZoomableVideo` | `src: string, zoomSegments: array` | `transformOrigin` |
| `Screenshot` | `src: string, scrollSpeed: number` | `scrollDelaySeconds` |
| `Caption` | `words: array of {text, start, end}` | `className` |
| `Logo` | `src: string` | `alt, position ("left"\|"right"), size` |
| `Music` | `src: string` | `volume (0-1), fadeInSeconds, fadeOutSeconds, loop` |
| `AsciiPlayer` | `mode: "static"\|"animated", castFile: string` | `playbackSpeed, startTime, endTime, theme, fontSize` |

### Project Conventions
- All durations in config files are in SECONDS (converted to frames via `getDurationInFrames(seconds, fps)`)
- Default FPS is 60 across all presets
- Presets: `Landscape-720p`, `Landscape-1080p`, `Square-1080p`, `Portrait-1080p`
- Use `createComposition()` utility to register compositions
- Each composition lives in `src/compositions/<name>/` with: `Composition.tsx`, `config.ts`, `content.ts`, `segments/`
- All Zod schemas must be exported alongside components for Studio UI

### Common Mistakes to Avoid
- Do NOT use `<img>` or `<video>` tags directly - use Remotion's `<Img>` and `<Video>`
- Do NOT forget `extrapolateLeft/Right: "clamp"` in `interpolate()` - values will exceed range
- Do NOT use `setTimeout` or `setInterval` - use frame-based timing
- Do NOT import from `react-dom` - Remotion handles rendering
- Do NOT use CSS animations for timing-critical effects - use `interpolate` or `spring`
- `BRollVideo` requires `startTime` prop (not optional despite schema default)
- Always preload media in `useEffect` with cleanup function
