"use client";

export function YouTubePlayerHost() {
  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 w-[1px] h-[1px] opacity-0 pointer-events-none overflow-hidden z-[-1]"
    >
      <div id="yt-player-hidden" />
    </div>
  );
}
