import { VIDEO } from "./wallet";

// A timeout alone can never grant a reward. Browser precision at media
// boundaries differs by up to a frame; a gap in the played ranges is a skip.
export function completedPlayback(
  media: Pick<
    HTMLVideoElement,
    "ended" | "played" | "duration" | "playbackRate"
  >,
  elapsedMs: number,
) {
  const { duration, played } = media;
  const tolerance = 0.06;
  return (
    media.ended &&
    media.playbackRate === 1 &&
    Math.abs(duration - VIDEO.seconds) <= tolerance &&
    elapsedMs >= (duration - tolerance) * 1000 &&
    played.length === 1 &&
    played.start(0) <= tolerance &&
    played.end(0) >= duration - tolerance
  );
}
