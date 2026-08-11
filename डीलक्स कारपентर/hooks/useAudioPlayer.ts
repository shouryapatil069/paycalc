"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Track } from "@/lib/audio/types";
import { loadYouTubeIframeApi, YTPlayer } from "@/lib/youtubeSdk";
import { trackEvent } from "@/lib/analytics";

interface UseAudioPlayerOptions {
  tracks: Track[];
  initialTrackIndex?: number;
}

export function useAudioPlayer({ tracks, initialTrackIndex = 0 }: UseAudioPlayerOptions) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(initialTrackIndex);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(tracks[initialTrackIndex]?.duration || 300);
  const [isReady, setIsReady] = useState(false);

  const currentTrack = tracks[currentTrackIndex] || tracks[0];
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isPlayingRef = useRef(false);
  const currentTrackIndexRef = useRef(currentTrackIndex);

  isPlayingRef.current = isPlaying;
  currentTrackIndexRef.current = currentTrackIndex;

  const playTrackAtIndex = useCallback(
    (index: number, shouldPlay: boolean = true) => {
      if (!tracks || tracks.length === 0) return;
      const targetIndex = (index + tracks.length) % tracks.length;
      setCurrentTrackIndex(targetIndex);
      const targetTrack = tracks[targetIndex];
      setCurrentTime(0);
      setDuration(targetTrack?.duration || 300);

      if (shouldPlay) {
        trackEvent({
          name: "track_play",
          properties: {
            trackId: targetTrack?.id,
            trackTitle: targetTrack?.title,
            artist: targetTrack?.artist,
          },
        });
      }

      if (ytPlayerRef.current && typeof ytPlayerRef.current.loadVideoById === "function" && targetTrack?.youtubeId) {
        try {
          if (shouldPlay) {
            ytPlayerRef.current.loadVideoById(targetTrack.youtubeId);
            setIsPlaying(true);
          } else {
            ytPlayerRef.current.cueVideoById(targetTrack.youtubeId);
            setIsPlaying(false);
          }
        } catch (e) {
          console.warn("[Playback] Error loading track video:", e);
        }
      } else {
        setIsPlaying(shouldPlay);
      }
    },
    [tracks]
  );

  // Initialize YouTube Player API in hidden container
  useEffect(() => {
    let isMounted = true;

    loadYouTubeIframeApi().then(() => {
      if (!isMounted) return;

      const playerDiv = document.getElementById("yt-player-hidden");
      if (!playerDiv) return;

      try {
        ytPlayerRef.current = new window.YT!.Player("yt-player-hidden", {
          height: "1",
          width: "1",
          videoId: currentTrack?.youtubeId || "WvO-N1QGg0c",
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            modestbranding: 1,
            rel: 0,
            playsinline: 1,
            enablejsapi: 1,
            origin: typeof window !== "undefined" ? window.location.origin : "",
          },
          events: {
            onReady: (event) => {
              if (!isMounted) return;
              setIsReady(true);
              const playerDuration = event.target.getDuration();
              if (playerDuration > 0) {
                setDuration(playerDuration);
              }
            },
            onStateChange: (event) => {
              if (!isMounted) return;
              const YTState = window.YT!.PlayerState;

              if (event.data === YTState.PLAYING) {
                setIsPlaying(true);
                const realDuration = event.target.getDuration();
                if (realDuration > 0) setDuration(realDuration);
              } else if (event.data === YTState.PAUSED) {
                setIsPlaying(false);
              } else if (event.data === YTState.ENDED) {
                setIsPlaying(false);
                trackEvent({
                  name: "track_complete",
                  properties: {
                    trackId: currentTrackIndexRef.current.toString(),
                    trackTitle: tracks[currentTrackIndexRef.current]?.title || "",
                  },
                });
                // Auto-advance to next track and loop
                const nextIndex = (currentTrackIndexRef.current + 1) % tracks.length;
                playTrackAtIndex(nextIndex, true);
              }
            },
            onError: (event) => {
              console.warn(
                `[Playback] Track unavailable for embedded playback (code ${event.data}), skipping to next track...`
              );
              const nextIndex = (currentTrackIndexRef.current + 1) % tracks.length;
              playTrackAtIndex(nextIndex, true);
            },
          },
        });
      } catch (err) {
        console.warn("[Playback] Error initializing YouTube player:", err);
      }
    });

    return () => {
      isMounted = false;
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore cleanup
        }
      }
    };
  }, []);

  // Sync real audio progress timer (only when actively playing)
  useEffect(() => {
    if (isPlaying) {
      progressIntervalRef.current = setInterval(() => {
        if (ytPlayerRef.current && typeof ytPlayerRef.current.getCurrentTime === "function") {
          try {
            const time = ytPlayerRef.current.getCurrentTime();
            if (typeof time === "number" && !isNaN(time) && time >= 0) {
              setCurrentTime(time);
            }
            const dur = ytPlayerRef.current.getDuration();
            if (typeof dur === "number" && dur > 0) {
              setDuration(dur);
            }
          } catch {
            // ignore
          }
        }
      }, 250);
    } else {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    }

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [isPlaying]);

  const togglePlay = useCallback(() => {
    if (ytPlayerRef.current && typeof ytPlayerRef.current.playVideo === "function") {
      if (isPlaying) {
        try {
          ytPlayerRef.current.pauseVideo();
        } catch {}
        setIsPlaying(false);
      } else {
        try {
          ytPlayerRef.current.playVideo();
        } catch {}
        setIsPlaying(true);
      }
    } else {
      setIsPlaying((prev) => !prev);
    }
  }, [isPlaying]);

  const nextTrack = useCallback(() => {
    playTrackAtIndex(currentTrackIndex + 1, true);
  }, [currentTrackIndex, playTrackAtIndex]);

  const previousTrack = useCallback(() => {
    playTrackAtIndex(currentTrackIndex - 1, true);
  }, [currentTrackIndex, playTrackAtIndex]);

  const seekTo = useCallback(
    (seconds: number) => {
      const clampedSeconds = Math.max(0, Math.min(seconds, duration));
      setCurrentTime(clampedSeconds);
      if (ytPlayerRef.current && typeof ytPlayerRef.current.seekTo === "function") {
        try {
          ytPlayerRef.current.seekTo(clampedSeconds, true);
        } catch {}
        trackEvent({
          name: "track_seek",
          properties: {
            trackId: currentTrack?.id,
            seekTo: clampedSeconds,
          },
        });
      }
    },
    [duration, currentTrack]
  );

  return {
    currentTrack,
    currentTrackIndex,
    isPlaying,
    currentTime,
    duration,
    isReady,
    togglePlay,
    nextTrack,
    previousTrack,
    seekTo,
  };
}
