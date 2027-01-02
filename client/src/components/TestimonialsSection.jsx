import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LuArrowRight,
  LuChevronLeft,
  LuChevronRight,
  LuCircleCheck,
  LuMaximize2,
  LuPause,
  LuPlay,
  LuRocket,
  LuSparkles,
  LuStar,
  LuVideo,
  LuVolume2,
  LuVolumeX,
  LuX,
} from 'react-icons/lu';
import {
  FadeIn,
  MOTION_EASE,
  MagneticButton,
  ScrollReveal,
  SpotlightCard,
  TextReveal,
} from './animations';
import { VIDEO_TESTIMONIALS } from '../data/courseData';

const FILTER_TABS = [
  { id: 'all', label: 'All Videos' },
  { id: 'students', label: 'Students & Beginners' },
  { id: 'working', label: 'Working & Doubt Support' },
];

const SPEED_OPTIONS = [1, 1.25, 1.5];
const WAVE_BARS = [
  0.35, 0.72, 0.5, 0.95, 0.65, 1, 0.58, 0.88, 0.42, 0.92, 0.62, 0.78, 0.45,
];

function formatTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function getActiveCaptionIndex(item, currentTime) {
  const lines = item?.captions || [];
  if (!lines.length) return 0;
  const total = Math.max(1, item.durationSeconds || 30);
  const ratio = Math.min(0.999, Math.max(0, currentTime / total));
  return Math.floor(ratio * lines.length);
}

function QuoteMarkIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
    </svg>
  );
}

function AudioSpectrum({ active, compact = false }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center ${compact ? 'h-4 gap-0.5' : 'h-6 gap-1'}`}
    >
      {WAVE_BARS.slice(0, compact ? 7 : WAVE_BARS.length).map((peak, idx) => (
        <motion.span
          key={idx}
          animate={
            active
              ? {
                  scaleY: [0.25, peak, 0.38, peak * 0.9, 0.25],
                  opacity: [0.7, 1, 0.8, 1, 0.7],
                }
              : { scaleY: 0.25, opacity: 0.45 }
          }
          transition={
            active
              ? {
                  duration: 0.72 + (idx % 5) * 0.11,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : { duration: 0.2 }
          }
          className={`${
            compact ? 'h-3.5 w-0.5' : 'h-5 w-1'
          } origin-center rounded-full bg-gradient-to-t from-[#00D4FF] via-[#0057FF] to-[#FF007A]`}
        />
      ))}
    </div>
  );
}

function StoryReelStage({ item, isPlaying, currentTime, large = false }) {
  const captionIdx = getActiveCaptionIndex(item, currentTime);
  const liveCaption = item?.captions?.[captionIdx] || item?.quote || '';

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#070B1E] p-4">
      <motion.div
        aria-hidden="true"
        animate={
          isPlaying
            ? {
                scale: [1, 1.18, 1],
                rotate: [0, 12, 0],
                opacity: [0.35, 0.55, 0.35],
              }
            : { scale: 1, rotate: 0, opacity: 0.24 }
        }
        transition={
          isPlaying
            ? { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.35 }
        }
        className={`pointer-events-none absolute -top-14 -right-12 ${
          large ? 'h-64 w-64' : 'h-44 w-44'
        } rounded-full bg-gradient-to-br ${item.accent} blur-3xl`}
      />

      <div className="relative z-10 flex flex-col items-center">
        <div
          className={`relative flex ${
            large
              ? 'h-20 w-20 text-2xl'
              : 'h-14 w-14 text-lg sm:h-16 sm:w-16 sm:text-xl'
          } items-center justify-center rounded-full bg-gradient-to-br ${item.accent} font-display font-extrabold text-white shadow-2xl ring-2 ring-white/30`}
        >
          {item.initials}
        </div>

        <div className="mt-2.5 flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3 py-1 backdrop-blur-md">
          <AudioSpectrum active={isPlaying} compact={!large} />
          <span className="font-mono text-[10px] font-bold tracking-wide text-white/85">
            {isPlaying ? 'LIVE AUDIO' : item.badge}
          </span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isPlaying && (
          <motion.div
            key={`${item.id}-${captionIdx}`}
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
            className={`pointer-events-none absolute inset-x-3 ${
              large ? 'bottom-16 mx-auto max-w-lg' : 'bottom-14'
            } z-10 rounded-2xl border border-white/18 bg-[#050814]/80 px-3.5 py-2 text-center shadow-xl backdrop-blur-xl`}
          >
            <p
              className={`font-medium leading-snug text-white/95 ${
                large ? 'text-xs sm:text-sm' : 'line-clamp-2 text-[11px]'
              }`}
            >
              &ldquo;{liveCaption}&rdquo;
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function GlassPlayerDock({
  item,
  isPlaying,
  isMuted,
  currentTime,
  totalDuration,
  playbackSpeed,
  onTogglePlay,
  onSeek,
  onToggleMute,
  onCycleSpeed,
  onExpand,
  isModal = false,
}) {
  const progressPct = Math.min(
    100,
    Math.max(0, (currentTime / Math.max(1, totalDuration)) * 100)
  );

  return (
    <div
      className={`z-20 ${
        isModal
          ? 'mx-3 mb-3 rounded-2xl px-3.5 py-2.5'
          : 'mx-2.5 mb-2.5 rounded-xl px-2.5 py-2'
      } border border-white/18 bg-[#060B22]/80 shadow-2xl shadow-black/50 backdrop-blur-xl`}
    >
      <div className="flex items-center gap-2 sm:gap-2.5">
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className={`flex ${
            isModal ? 'h-8 w-8' : 'h-7 w-7'
          } shrink-0 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-br ${item.accent} text-white shadow-sm transition-transform hover:scale-105`}
        >
          {isPlaying ? (
            <LuPause className="h-3.5 w-3.5" />
          ) : (
            <LuPlay className="ml-0.5 h-3.5 w-3.5 fill-current" />
          )}
        </motion.button>

        <div className="group/seek relative flex h-5 flex-1 items-center">
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/18 transition-all group-hover/seek:h-2">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#00D4FF] via-[#0057FF] to-[#FF007A]"
            />
          </div>
          <div
            style={{ left: `calc(${progressPct}% - 6px)` }}
            className="pointer-events-none absolute h-3 w-3 rounded-full border-2 border-white bg-[#00D4FF] opacity-0 shadow-md transition-opacity group-hover/seek:opacity-100"
          />
          <input
            type="range"
            min={0}
            max={totalDuration}
            step={0.1}
            value={Math.min(currentTime, totalDuration)}
            onChange={(e) => onSeek(e.target.value)}
            aria-label={`Seek ${item.name}'s video`}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>

        <span className="hidden shrink-0 font-mono text-[10px] font-semibold text-white/80 sm:inline">
          {formatTime(currentTime)}/{formatTime(totalDuration)}
        </span>

        <button
          type="button"
          onClick={onCycleSpeed}
          aria-label={`Playback speed ${playbackSpeed}x`}
          title="Playback speed"
          className="shrink-0 cursor-pointer rounded-md border border-white/15 bg-white/10 px-1.5 py-1 font-mono text-[10px] font-bold text-white/90 transition-colors hover:border-[#00D4FF]/60 hover:text-[#00D4FF]"
        >
          {playbackSpeed}x
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          {isMuted ? (
            <LuVolumeX className="h-3.5 w-3.5 text-white/65" />
          ) : (
            <LuVolume2 className="h-3.5 w-3.5 text-[#00D4FF]" />
          )}
        </button>

        {!isModal && onExpand && (
          <button
            type="button"
            onClick={onExpand}
            aria-label={`Open ${item.name}'s video in theater view`}
            title="Theater View"
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-[#0057FF]"
          >
            <LuMaximize2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

export default function TestimonialsSection({
  onEnrollClick,
  priceLabel = '₹999',
  onModalChange,
}) {
  const [filter, setFilter] = useState('all');
  const [playingId, setPlayingId] = useState(null);
  const [mutedIds, setMutedIds] = useState({});
  const [progressMap, setProgressMap] = useState({});
  const [durationsMap, setDurationsMap] = useState({});
  const [portraitMap, setPortraitMap] = useState({});
  const [failedVideoIds, setFailedVideoIds] = useState({});
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const [modalId, setModalId] = useState(null);
  const [modalPlaying, setModalPlaying] = useState(false);

  const inlineVideoRefs = useRef({});
  const modalVideoRef = useRef(null);
  const hasStartedRef = useRef({});

  const filteredTestimonials = useMemo(() => {
    if (filter === 'all') return VIDEO_TESTIMONIALS;
    if (filter === 'students') {
      return VIDEO_TESTIMONIALS.filter(
        (item) => item.track === 'students' || item.track === 'beginners'
      );
    }
    return VIDEO_TESTIMONIALS.filter(
      (item) => item.track === 'working' || item.track === 'mentorship'
    );
  }, [filter]);

  const modalIndex = useMemo(
    () => VIDEO_TESTIMONIALS.findIndex((item) => item.id === modalId),
    [modalId]
  );

  const activeModalItem =
    modalIndex >= 0 ? VIDEO_TESTIMONIALS[modalIndex] : null;

  useEffect(() => {
    if (typeof onModalChange === 'function') {
      onModalChange(Boolean(modalId));
    }
  }, [modalId, onModalChange]);

  useEffect(() => {
    Object.values(inlineVideoRefs.current).forEach((el) => {
      if (el) el.playbackRate = playbackSpeed;
    });
    if (modalVideoRef.current) {
      modalVideoRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed, playingId, modalId]);

  useEffect(() => {
    if (!modalId) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalId(null);
        setModalPlaying(false);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (modalIndex + 1) % VIDEO_TESTIMONIALS.length;
        const nextItem = VIDEO_TESTIMONIALS[nextIdx];
        hasStartedRef.current[nextItem.id] = true;
        setModalId(nextItem.id);
        setModalPlaying(true);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx =
          (modalIndex - 1 + VIDEO_TESTIMONIALS.length) %
          VIDEO_TESTIMONIALS.length;
        const prevItem = VIDEO_TESTIMONIALS[prevIdx];
        hasStartedRef.current[prevItem.id] = true;
        setModalId(prevItem.id);
        setModalPlaying(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalId, modalIndex]);

  useEffect(() => {
    const activeId = modalId ? (modalPlaying ? modalId : null) : playingId;
    if (!activeId) return undefined;

    const item = VIDEO_TESTIMONIALS.find((entry) => entry.id === activeId);
    if (!item) return undefined;

    const hasRealVideo =
      Boolean(item.videoUrl) && !failedVideoIds[item.id];
    if (hasRealVideo) return undefined;

    const total = durationsMap[item.id] || item.durationSeconds || 40;
    const interval = setInterval(() => {
      setProgressMap((prev) => {
        const current = prev[activeId] || 0;
        const next = current + 0.1 * playbackSpeed;
        if (next >= total) {
          if (modalId) {
            setModalPlaying(false);
          } else {
            setPlayingId(null);
          }
          return { ...prev, [activeId]: 0 };
        }
        return { ...prev, [activeId]: next };
      });
    }, 100);

    return () => clearInterval(interval);
  }, [
    playingId,
    modalId,
    modalPlaying,
    failedVideoIds,
    durationsMap,
    playbackSpeed,
  ]);

  const pauseAllInlineVideos = (exceptId = null) => {
    Object.entries(inlineVideoRefs.current).forEach(([id, videoEl]) => {
      if (id !== exceptId && videoEl && !videoEl.paused) {
        videoEl.pause();
      }
    });
  };

  const handleTogglePlay = (item) => {
    const id = item.id;
    const hasRealVideo = Boolean(item.videoUrl) && !failedVideoIds[id];
    const videoEl = inlineVideoRefs.current[id];

    if (playingId === id) {
      if (hasRealVideo && videoEl) {
        videoEl.pause();
      }
      setPlayingId(null);
      return;
    }

    pauseAllInlineVideos(id);
    setPlayingId(id);

    if (hasRealVideo && videoEl) {
      if (!hasStartedRef.current[id]) {
        hasStartedRef.current[id] = true;
        videoEl.currentTime = 0;
        setProgressMap((prev) => ({ ...prev, [id]: 0 }));
      }
      videoEl.playbackRate = playbackSpeed;
      videoEl.play().catch(() => {
        setFailedVideoIds((prev) => ({ ...prev, [id]: true }));
      });
    }
  };

  const handleToggleMute = (id) => {
    setMutedIds((prev) => {
      const nextMuted = !prev[id];
      const inlineEl = inlineVideoRefs.current[id];
      if (inlineEl) inlineEl.muted = nextMuted;
      if (modalId === id && modalVideoRef.current) {
        modalVideoRef.current.muted = nextMuted;
      }
      return { ...prev, [id]: nextMuted };
    });
  };

  const handleCycleSpeed = () => {
    setPlaybackSpeed((prev) => {
      const idx = SPEED_OPTIONS.indexOf(prev);
      return SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    });
  };

  const handleSeek = (item, newTime, isModal = false) => {
    const id = item.id;
    hasStartedRef.current[id] = true;
    const clamped = Math.max(
      0,
      Math.min(
        durationsMap[id] || item.durationSeconds || 40,
        Number(newTime) || 0
      )
    );
    setProgressMap((prev) => ({ ...prev, [id]: clamped }));
    const targetVideo = isModal
      ? modalVideoRef.current
      : inlineVideoRefs.current[id];
    if (targetVideo && item.videoUrl && !failedVideoIds[id]) {
      targetVideo.currentTime = clamped;
    }
  };

  const handleOpenModal = (item) => {
    pauseAllInlineVideos();
    setPlayingId(null);
    hasStartedRef.current[item.id] = true;
    setModalId(item.id);
    setModalPlaying(true);
  };

  const handleCloseModal = () => {
    if (modalVideoRef.current && !modalVideoRef.current.paused) {
      modalVideoRef.current.pause();
    }
    setModalPlaying(false);
    setModalId(null);
  };

  const handleModalPlayToggle = () => {
    if (!activeModalItem) return;
    const id = activeModalItem.id;
    const hasRealVideo =
      Boolean(activeModalItem.videoUrl) && !failedVideoIds[id];

    if (modalPlaying) {
      if (hasRealVideo && modalVideoRef.current) {
        modalVideoRef.current.pause();
      }
      setModalPlaying(false);
    } else {
      setModalPlaying(true);
      if (hasRealVideo && modalVideoRef.current) {
        modalVideoRef.current.playbackRate = playbackSpeed;
        modalVideoRef.current.play().catch(() => {
          setFailedVideoIds((prev) => ({ ...prev, [id]: true }));
        });
      }
    }
  };

  const stepModal = (dir) => {
    if (modalIndex < 0) return;
    const nextIdx =
      (modalIndex + dir + VIDEO_TESTIMONIALS.length) %
      VIDEO_TESTIMONIALS.length;
    const nextItem = VIDEO_TESTIMONIALS[nextIdx];
    hasStartedRef.current[nextItem.id] = true;
    setModalId(nextItem.id);
    setModalPlaying(true);
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFF]/70 to-white py-6 sm:py-8 lg:py-10"
    >
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#00D4FF]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-[#FF007A]/8 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn direction="down" duration={0.45}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF007A]/20 bg-[#FF007A]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF007A] sm:px-3.5 sm:text-xs">
              <LuVideo className="h-3.5 w-3.5" />
              Student Video Stories
            </span>
          </FadeIn>

          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B1026] sm:mt-2.5 sm:text-4xl">
            <TextReveal
              text="Real Learners. Real Video Stories."
              stagger={0.06}
              highlightWords={['Video', 'Stories.']}
              highlightClassName="text-gradient-brand"
              className="justify-center"
            />
          </h2>

          <FadeIn direction="up" delay={0.1}>
            <p className="mt-1.5 text-sm text-[#0B1026]/70 sm:mt-2 sm:text-base lg:text-lg">
              Every card features a learner&apos;s interactive video—watch how
              students and beginners built, debugged, and launched real sites
              with AI.
            </p>
          </FadeIn>

          {/* Compact Trust Strip */}
          <FadeIn direction="up" delay={0.15}>
            <div className="mt-3.5 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#0B1026]/10 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1026]/80 shadow-sm sm:gap-4 sm:px-5">
              <span className="inline-flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FF007A]/15 text-[#FF007A]">
                  <LuVideo className="h-3 w-3" />
                </span>
                <span>{VIDEO_TESTIMONIALS.length} Video Reels</span>
              </span>
              <span className="hidden h-3.5 w-px bg-[#0B1026]/15 sm:inline-block" />
              <span className="inline-flex items-center gap-1">
                <LuStar className="h-3.5 w-3.5 fill-[#FFB800] text-[#FFB800]" />
                <span>5.0 Average Rating</span>
              </span>
              <span className="hidden h-3.5 w-px bg-[#0B1026]/15 sm:inline-block" />
              <span className="inline-flex items-center gap-1 text-[#0057FF]">
                <LuCircleCheck className="h-3.5 w-3.5" />
                <span>Verified Course Learners</span>
              </span>
            </div>
          </FadeIn>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-5 flex justify-center sm:mt-6">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-[#0B1026]/10 bg-white p-1 shadow-xs sm:gap-1.5 sm:p-1.5">
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab.id;
              const count =
                tab.id === 'all'
                  ? VIDEO_TESTIMONIALS.length
                  : tab.id === 'students'
                    ? VIDEO_TESTIMONIALS.filter(
                        (t) => t.track === 'students' || t.track === 'beginners'
                      ).length
                    : VIDEO_TESTIMONIALS.filter(
                        (t) => t.track === 'working' || t.track === 'mentorship'
                      ).length;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    pauseAllInlineVideos();
                    setPlayingId(null);
                    setFilter(tab.id);
                  }}
                  className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-bold transition-colors sm:px-4 sm:py-2 sm:text-xs ${
                    isActive
                      ? 'text-white'
                      : 'text-[#0B1026]/70 hover:text-[#0B1026]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="testimonialFilterPill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0057FF] to-[#6A00F4] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#0B1026]/8 text-[#0B1026]/65'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Bento Video Cards Grid */}
        <motion.div
          layout
          className="mt-5 grid grid-cols-1 items-start gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredTestimonials.map((item, idx) => {
              const isPlaying = playingId === item.id;
              const isAnyPlaying = Boolean(playingId);
              const isExpanded = expandedId === item.id;
              const isMuted = Boolean(mutedIds[item.id]);
              const totalDuration =
                durationsMap[item.id] || item.durationSeconds || 40;
              const currentTime = progressMap[item.id] || 0;
              const progressPct = Math.min(
                100,
                Math.max(0, (currentTime / Math.max(1, totalDuration)) * 100)
              );
              const hasRealVideo =
                Boolean(item.videoUrl) && !failedVideoIds[item.id];
              const isPortrait = Boolean(portraitMap[item.id]);

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{
                    opacity: isAnyPlaying && !isPlaying ? 0.9 : 1,
                    y: isPlaying ? -4 : 0,
                    scale: 1,
                  }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.34,
                    delay: (idx % 3) * 0.05,
                    ease: MOTION_EASE,
                  }}
                >
                  <SpotlightCard
                    spotlightColor={
                      isPlaying
                        ? 'rgba(0, 212, 255, 0.16)'
                        : 'rgba(0, 87, 255, 0.1)'
                    }
                    className={`group relative flex flex-col overflow-hidden rounded-[26px] border p-2.5 transition-all duration-300 sm:rounded-[30px] sm:p-3 ${
                      isPlaying
                        ? 'border-[#0057FF]/65 bg-[#0B1026] text-white shadow-[0_26px_65px_-14px_rgba(0,87,255,0.45)] ring-2 ring-[#00D4FF]/40'
                        : 'border-[#0B1026]/10 bg-white text-[#0B1026] shadow-[0_18px_42px_-16px_rgba(11,16,38,0.14)] hover:-translate-y-1 hover:border-[#0057FF]/35 hover:shadow-[0_26px_55px_-14px_rgba(0,87,255,0.2)]'
                    }`}
                  >
                    {/* Inset Top Gradient Accent Ribbon (cleanly inside rounded corners) */}
                    <div
                      className={`absolute inset-x-6 top-0 z-30 h-1 rounded-b-full transition-opacity duration-300 ${
                        isPlaying
                          ? 'bg-shimmer-border opacity-100'
                          : `bg-gradient-to-r ${item.accent} opacity-80 group-hover:opacity-100`
                      }`}
                    />

                    {/* Subtle Corner Ambient Aura inside Card */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-gradient-to-br ${item.accent} blur-2xl transition-opacity duration-300 ${
                        isPlaying
                          ? 'opacity-22'
                          : 'opacity-8 group-hover:opacity-16'
                      }`}
                    />

                    {/* === INSET ROUNDED VIDEO VIEWPORT === */}
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#070B1E] ring-1 transition-all sm:rounded-[22px] ${
                        isPlaying
                          ? 'ring-[#00D4FF]/50 shadow-lg shadow-[#00D4FF]/20'
                          : 'ring-[#0B1026]/15 shadow-inner'
                      }`}
                    >
                      {/* Vibrant Multi-Layer Studio Backdrop Behind Portrait/Loading Video */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0E1638] via-[#070B1E] to-[#1B1040] ${
                          hasRealVideo && !isPortrait ? 'hidden' : 'block'
                        }`}
                      />
                      {hasRealVideo && isPortrait && (
                        <>
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} transition-opacity duration-300 ${
                              isPlaying ? 'opacity-30' : 'opacity-20'
                            } blur-2xl`}
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-20"
                            style={{
                              backgroundImage:
                                'radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)',
                              backgroundSize: '16px 16px',
                            }}
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 left-3 z-[2] hidden flex-col justify-center gap-2 sm:flex"
                          >
                            <div className="rounded-xl border border-white/12 bg-white/6 px-2 py-1.5 backdrop-blur-md">
                              <AudioSpectrum active={isPlaying} compact />
                            </div>
                          </div>
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 right-3 z-[2] hidden flex-col items-end justify-center sm:flex"
                          >
                            <span className="font-display text-3xl font-black tracking-tighter text-white/10 select-none">
                              0{idx + 1}
                            </span>
                          </div>
                        </>
                      )}

                      {/* Real HTML5 Video Element */}
                      <video
                        ref={(el) => {
                          inlineVideoRefs.current[item.id] = el;
                        }}
                        src={hasRealVideo ? item.videoUrl : undefined}
                        poster={item.posterUrl || undefined}
                        playsInline
                        preload="metadata"
                        muted={isMuted}
                        onLoadedMetadata={(e) => {
                          const video = e.currentTarget;
                          if (!video) return;
                          const { duration, videoWidth, videoHeight } = video;
                          if (duration && Number.isFinite(duration)) {
                            setDurationsMap((prev) => ({
                              ...prev,
                              [item.id]: duration,
                            }));
                          }
                          if (videoWidth && videoHeight) {
                            setPortraitMap((prev) => ({
                              ...prev,
                              [item.id]: videoHeight > videoWidth,
                            }));
                          }
                          // Seek to 1.2s so every card shows a bright face frame (never black)
                          if (
                            !hasStartedRef.current[item.id] &&
                            duration > 1.5
                          ) {
                            video.currentTime = 1.2;
                          }
                        }}
                        onPlay={(e) => {
                          if (e.currentTarget) {
                            e.currentTarget.playbackRate = playbackSpeed;
                          }
                        }}
                        onTimeUpdate={(e) => {
                          if (!hasStartedRef.current[item.id]) return;
                          const time = e.currentTarget?.currentTime;
                          if (typeof time !== 'number') return;
                          setProgressMap((prev) => ({
                            ...prev,
                            [item.id]: time,
                          }));
                        }}
                        onEnded={(e) => {
                          const video = e.currentTarget;
                          hasStartedRef.current[item.id] = false;
                          if (video) {
                            video.currentTime =
                              video.duration > 1.5 ? 1.2 : 0;
                          }
                          setPlayingId(null);
                          setProgressMap((prev) => ({
                            ...prev,
                            [item.id]: 0,
                          }));
                        }}
                        onError={() => {
                          if (item.videoUrl) {
                            setFailedVideoIds((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }));
                          }
                        }}
                        className={`relative z-[1] transition-opacity duration-300 ${
                          isPortrait
                            ? 'mx-auto h-full w-auto max-w-full rounded-lg object-contain shadow-[0_0_32px_rgba(0,0,0,0.75)] ring-1 ring-white/20'
                            : 'h-full w-full object-cover'
                        } ${hasRealVideo ? 'opacity-100' : 'opacity-0'}`}
                      />

                      {!hasRealVideo && (
                        <div className="absolute inset-0">
                          <StoryReelStage
                            item={item}
                            isPlaying={isPlaying}
                            currentTime={currentTime}
                          />
                        </div>
                      )}

                      {/* Top Progress Laser Bar during Playback */}
                      {isPlaying && (
                        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1 bg-white/10">
                          <div
                            style={{ width: `${progressPct}%` }}
                            className="h-full bg-gradient-to-r from-[#00D4FF] via-[#0057FF] to-[#FF007A] transition-[width] duration-100"
                          />
                        </div>
                      )}

                      {/* Top Frosted Glass Badges */}
                      <div className="pointer-events-none absolute inset-x-2.5 top-2.5 z-10 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold backdrop-blur-md transition-colors ${
                            isPlaying
                              ? 'border-emerald-400/40 bg-emerald-500/20 text-emerald-200'
                              : 'border-white/18 bg-[#050814]/70 text-white'
                          }`}
                        >
                          {isPlaying ? (
                            <span className="relative flex h-2 w-2">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                            </span>
                          ) : (
                            <LuCircleCheck className="h-3 w-3 text-[#00D4FF]" />
                          )}
                          <span>
                            {isPlaying ? 'NOW PLAYING' : item.trackLabel}
                          </span>
                        </span>

                        <span className="rounded-full border border-white/18 bg-[#050814]/70 px-2.5 py-1 font-mono text-[10px] font-bold text-white/95 backdrop-blur-md">
                          {isPlaying || currentTime > 0.1
                            ? `${formatTime(currentTime)} / ${formatTime(totalDuration)}`
                            : durationsMap[item.id]
                              ? formatTime(durationsMap[item.id])
                              : item.duration}
                        </span>
                      </div>

                      {/* Center Tactile Glass Play / Pause Trigger */}
                      <button
                        type="button"
                        onClick={() => handleTogglePlay(item)}
                        aria-label={
                          isPlaying
                            ? `Pause ${item.name}'s video testimonial`
                            : `Play ${item.name}'s video testimonial`
                        }
                        className={`absolute inset-0 z-10 flex cursor-pointer items-center justify-center transition-opacity duration-200 ${
                          isPlaying
                            ? 'opacity-0 group-hover:opacity-100'
                            : 'opacity-100'
                        }`}
                      >
                        <motion.span
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.92 }}
                          className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white shadow-2xl shadow-black/50 backdrop-blur-xl"
                        >
                          {!isPlaying && (
                            <span
                              className={`pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-r ${item.accent} opacity-35 blur-md transition-opacity group-hover:opacity-60`}
                            />
                          )}
                          <span
                            className={`relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${item.accent} shadow-inner`}
                          >
                            {isPlaying ? (
                              <LuPause className="h-5 w-5" />
                            ) : (
                              <LuPlay className="ml-0.5 h-5 w-5 fill-current" />
                            )}
                          </span>
                        </motion.span>
                      </button>

                      {/* Bottom Floating Glass Control Dock */}
                      <div className="absolute inset-x-0 bottom-0 z-20">
                        <GlassPlayerDock
                          item={item}
                          isPlaying={isPlaying}
                          isMuted={isMuted}
                          currentTime={currentTime}
                          totalDuration={totalDuration}
                          playbackSpeed={playbackSpeed}
                          onTogglePlay={() => handleTogglePlay(item)}
                          onSeek={(val) => handleSeek(item, val)}
                          onToggleMute={() => handleToggleMute(item.id)}
                          onCycleSpeed={handleCycleSpeed}
                          onExpand={() => handleOpenModal(item)}
                        />
                      </div>
                    </div>

                    {/* === ATTRACTIVE WHITE CARD BODY === */}
                    <div className="relative z-10 flex flex-1 flex-col justify-between px-2 pt-3.5 pb-1.5 sm:px-2.5 sm:pt-4 sm:pb-2">
                      <div>
                        {/* Rating Stars + Project Built Pill */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              isPlaying
                                ? 'bg-white/10 text-[#FFB800]'
                                : 'bg-[#FFB800]/12 text-[#B45309]'
                            }`}
                          >
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: 5 }).map((_, starIdx) => (
                                <LuStar
                                  key={starIdx}
                                  className="h-2.5 w-2.5 fill-[#FFB800] text-[#FFB800]"
                                />
                              ))}
                            </div>
                            <span className="ml-0.5 font-mono">
                              {item.rating.toFixed(1)}
                            </span>
                          </div>

                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold ${
                              isPlaying
                                ? 'border-[#00D4FF]/30 bg-[#00D4FF]/15 text-[#00D4FF]'
                                : 'border-[#0057FF]/15 bg-gradient-to-r from-[#00D4FF]/10 to-[#0057FF]/10 text-[#0057FF]'
                            }`}
                          >
                            {item.projectBuilt}
                          </span>
                        </div>

                        {/* Stylish Quote Box with Read More Toggle */}
                        <div
                          className={`relative mt-2.5 overflow-hidden rounded-2xl border p-2.5 transition-colors sm:p-3 ${
                            isPlaying
                              ? 'border-white/12 bg-white/6'
                              : 'border-[#0B1026]/8 bg-[#F8FAFF]/90 group-hover:bg-[#F8FAFF]'
                          }`}
                        >
                          <span
                            className={`absolute inset-y-2.5 left-0 w-1 rounded-r-full bg-gradient-to-b ${item.accent}`}
                          />
                          <div className="flex items-start gap-2 pl-1">
                            <QuoteMarkIcon
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                isPlaying
                                  ? 'text-[#00D4FF]/80'
                                  : 'text-[#0057FF]/40'
                              }`}
                            />
                            <div className="min-w-0 flex-1">
                              <p
                                className={`text-xs leading-relaxed sm:text-[13px] ${
                                  isExpanded ? '' : 'line-clamp-2'
                                } ${
                                  isPlaying
                                    ? 'text-white/92'
                                    : 'text-[#0B1026]/80'
                                }`}
                              >
                                {isExpanded
                                  ? item.quote
                                  : item.shortQuote || item.quote}
                              </p>

                              {isExpanded && (
                                <div
                                  className={`mt-2 flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold ${
                                    isPlaying
                                      ? 'bg-emerald-500/12 text-emerald-200'
                                      : 'bg-emerald-50/90 text-emerald-800'
                                  }`}
                                >
                                  <LuCircleCheck
                                    className={`h-3.5 w-3.5 shrink-0 ${
                                      isPlaying
                                        ? 'text-emerald-400'
                                        : 'text-emerald-600'
                                    }`}
                                  />
                                  <span>{item.beforeAfter.after}</span>
                                </div>
                              )}

                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedId((prev) =>
                                    prev === item.id ? null : item.id
                                  )
                                }
                                className={`mt-1.5 inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold transition-colors ${
                                  isPlaying
                                    ? 'text-[#00D4FF] hover:text-white'
                                    : 'text-[#0057FF] hover:text-[#6A00F4]'
                                }`}
                              >
                                <span>
                                  {isExpanded ? 'Show less' : 'Read more'}
                                </span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Polished Author Row + Theater Button */}
                      <div
                        className={`mt-3.5 flex items-center justify-between gap-2 border-t pt-3 ${
                          isPlaying ? 'border-white/12' : 'border-[#0B1026]/8'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="relative shrink-0">
                            <div
                              className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} font-display text-xs font-extrabold text-white shadow-sm ring-2 ${
                                isPlaying ? 'ring-white/25' : 'ring-white'
                              }`}
                            >
                              {item.initials}
                            </div>
                            <span
                              title="Verified Student"
                              className={`absolute -right-1 -bottom-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ${
                                isPlaying ? 'ring-[#0B1026]' : 'ring-white'
                              }`}
                            >
                              <LuCircleCheck className="h-2.5 w-2.5" />
                            </span>
                          </div>
                          <div className="min-w-0">
                            <h3
                              className={`truncate font-display text-sm font-bold ${
                                isPlaying ? 'text-white' : 'text-[#0B1026]'
                              }`}
                            >
                              {item.name}
                            </h3>
                            <p
                              className={`truncate text-[11px] ${
                                isPlaying
                                  ? 'text-white/65'
                                  : 'text-[#0B1026]/60'
                              }`}
                            >
                              {item.role}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleOpenModal(item)}
                          className={`group/btn inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-bold transition-all ${
                            isPlaying
                              ? `bg-gradient-to-r ${item.accent} text-white shadow-md shadow-[#0057FF]/30`
                              : 'border border-[#0B1026]/10 bg-[#F8FAFF] text-[#0057FF] hover:border-transparent hover:bg-gradient-to-r hover:from-[#0057FF] hover:to-[#6A00F4] hover:text-white hover:shadow-md hover:shadow-[#0057FF]/20'
                          }`}
                        >
                          <LuMaximize2 className="h-3 w-3" />
                          <span>Theater</span>
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Social Proof Banner */}
        <ScrollReveal variant="fadeUp" delay={0.12}>
          <div className="relative mt-6 overflow-hidden rounded-2xl bg-[#0B1026] p-4 text-white shadow-xl shadow-[#0057FF]/12 sm:mt-8 sm:rounded-3xl sm:p-6">
            <div className="bg-shimmer-border absolute inset-x-0 top-0 h-1.5" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#00D4FF]/18 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-[#FF007A]/18 blur-2xl" />

            <div className="relative flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#00D4FF]">
                  <LuSparkles className="h-3 w-3" />
                  Your Project Could Be Next
                </span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-white sm:text-xl">
                  Ready to Build &amp; Launch Your Own Website with AI?
                </h3>
                <p className="mt-0.5 text-xs text-white/70 sm:text-sm">
                  Join TechNeest Academy today for {priceLabel} and ship your
                  live NEXORA storefront step by step.
                </p>
              </div>

              <MagneticButton
                onClick={onEnrollClick}
                shine
                className="btn-3d-primary group inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white sm:w-auto sm:rounded-2xl sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <LuRocket className="relative z-10 h-4 w-4" />
                <span className="relative z-10">Enroll Now • {priceLabel}</span>
                <LuArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-[5px]" />
              </MagneticButton>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* === CINEMA THEATER LIGHTBOX MODAL === */}
      <AnimatePresence>
        {activeModalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleCloseModal}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${activeModalItem.name} video testimonial`}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#040714]/86 p-3 backdrop-blur-lg sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.26, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92dvh] w-full max-w-5xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#0B1026] text-white shadow-[0_32px_90px_-16px_rgba(0,87,255,0.45)]"
            >
              <div className="bg-shimmer-border sticky top-0 z-30 h-1.5 w-full" />

              {/* Modal Header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6 sm:py-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/12 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#00D4FF]">
                    {modalPlaying ? (
                      <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    ) : (
                      <LuVideo className="h-3 w-3" />
                    )}
                    Theater Mode • {modalIndex + 1}/{VIDEO_TESTIMONIALS.length}
                  </span>
                  <span className="hidden truncate text-xs font-semibold text-white/70 sm:inline">
                    {activeModalItem.name} • {activeModalItem.projectBuilt}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepModal(-1)}
                    aria-label="Previous video testimonial"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/8 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                  >
                    <LuChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepModal(1)}
                    aria-label="Next video testimonial"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/8 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                  >
                    <LuChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    aria-label="Close video modal"
                    className="ml-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/8 text-white/80 transition-colors hover:bg-[#FF007A] hover:text-white"
                  >
                    <LuX className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  {(() => {
                    const id = activeModalItem.id;
                    const hasRealVideo =
                      Boolean(activeModalItem.videoUrl) && !failedVideoIds[id];
                    const totalDuration =
                      durationsMap[id] ||
                      activeModalItem.durationSeconds ||
                      40;
                    const currentTime = progressMap[id] || 0;
                    const isMuted = Boolean(mutedIds[id]);
                    const isPortrait = Boolean(portraitMap[id]);
                    const progressPct = Math.min(
                      100,
                      Math.max(0, (currentTime / Math.max(1, totalDuration)) * 100)
                    );

                    return (
                      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-[#050814] shadow-2xl">
                        {hasRealVideo && isPortrait && (
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeModalItem.accent} opacity-20 blur-3xl`}
                          />
                        )}
                        {modalPlaying && (
                          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1 bg-white/10">
                            <div
                              style={{ width: `${progressPct}%` }}
                              className="h-full bg-gradient-to-r from-[#00D4FF] via-[#0057FF] to-[#FF007A]"
                            />
                          </div>
                        )}

                        <video
                          key={activeModalItem.id}
                          ref={modalVideoRef}
                          src={
                            hasRealVideo ? activeModalItem.videoUrl : undefined
                          }
                          poster={activeModalItem.posterUrl || undefined}
                          autoPlay={hasRealVideo}
                          playsInline
                          muted={isMuted}
                          onLoadedMetadata={(e) => {
                            const video = e.currentTarget;
                            if (!video) return;
                            const { duration, videoWidth, videoHeight } = video;
                            if (duration && Number.isFinite(duration)) {
                              setDurationsMap((prev) => ({
                                ...prev,
                                [id]: duration,
                              }));
                            }
                            if (videoWidth && videoHeight) {
                              setPortraitMap((prev) => ({
                                ...prev,
                                [id]: videoHeight > videoWidth,
                              }));
                            }
                            video.playbackRate = playbackSpeed;
                          }}
                          onPlay={(e) => {
                            if (e.currentTarget) {
                              e.currentTarget.playbackRate = playbackSpeed;
                            }
                          }}
                          onTimeUpdate={(e) => {
                            const time = e.currentTarget?.currentTime;
                            if (typeof time !== 'number') return;
                            setProgressMap((prev) => ({
                              ...prev,
                              [id]: time,
                            }));
                          }}
                          onEnded={(e) => {
                            if (e.currentTarget) {
                              e.currentTarget.currentTime = 0;
                            }
                            setModalPlaying(false);
                            setProgressMap((prev) => ({ ...prev, [id]: 0 }));
                          }}
                          onError={() => {
                            if (activeModalItem.videoUrl) {
                              setFailedVideoIds((prev) => ({
                                ...prev,
                                [id]: true,
                              }));
                            }
                          }}
                          className={`relative z-[1] h-full w-full ${
                            isPortrait ? 'object-contain' : 'object-cover'
                          } ${hasRealVideo ? 'block' : 'hidden'}`}
                        />

                        {!hasRealVideo && (
                          <StoryReelStage
                            item={activeModalItem}
                            isPlaying={modalPlaying}
                            currentTime={currentTime}
                            large
                          />
                        )}

                        <button
                          type="button"
                          onClick={handleModalPlayToggle}
                          aria-label={modalPlaying ? 'Pause' : 'Play'}
                          className={`absolute inset-0 z-10 flex cursor-pointer items-center justify-center transition-opacity duration-200 ${
                            modalPlaying
                              ? 'opacity-0 hover:opacity-100'
                              : 'opacity-100'
                          }`}
                        >
                          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-2xl backdrop-blur-xl">
                            <span
                              className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${activeModalItem.accent}`}
                            >
                              {modalPlaying ? (
                                <LuPause className="h-5 w-5" />
                              ) : (
                                <LuPlay className="ml-0.5 h-5 w-5 fill-current" />
                              )}
                            </span>
                          </span>
                        </button>

                        <div className="absolute inset-x-0 bottom-0 z-20">
                          <GlassPlayerDock
                            item={activeModalItem}
                            isPlaying={modalPlaying}
                            isMuted={isMuted}
                            currentTime={currentTime}
                            totalDuration={totalDuration}
                            playbackSpeed={playbackSpeed}
                            onTogglePlay={handleModalPlayToggle}
                            onSeek={(val) =>
                              handleSeek(activeModalItem, val, true)
                            }
                            onToggleMute={() => handleToggleMute(id)}
                            onCycleSpeed={handleCycleSpeed}
                            isModal
                          />
                        </div>
                      </div>
                    );
                  })()}

                  {activeModalItem.captions?.length > 0 && (
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {activeModalItem.captions.map((caption, capIdx) => {
                        const total =
                          durationsMap[activeModalItem.id] ||
                          activeModalItem.durationSeconds ||
                          40;
                        const targetSec =
                          (capIdx / activeModalItem.captions.length) * total;
                        const activeCapIdx = getActiveCaptionIndex(
                          activeModalItem,
                          progressMap[activeModalItem.id] || 0
                        );
                        const isCapActive =
                          modalPlaying && activeCapIdx === capIdx;
                        const labels = [
                          '01 Before',
                          '02 Learning',
                          '03 Outcome',
                        ];

                        return (
                          <button
                            key={caption}
                            type="button"
                            onClick={() => {
                              handleSeek(activeModalItem, targetSec, true);
                              if (!modalPlaying) handleModalPlayToggle();
                            }}
                            className={`cursor-pointer rounded-xl border p-2 text-left transition-all ${
                              isCapActive
                                ? 'border-[#00D4FF]/60 bg-[#00D4FF]/12 text-white'
                                : 'border-white/10 bg-white/5 text-white/65 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            <span className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#00D4FF]">
                              {labels[capIdx] || `0${capIdx + 1} Moment`}
                            </span>
                            <span className="mt-0.5 line-clamp-1 block text-[11px]">
                              {caption}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${activeModalItem.accent} font-display text-sm font-extrabold text-white ring-2 ring-white/20`}
                      >
                        {activeModalItem.initials}
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-extrabold text-white">
                          {activeModalItem.name}
                        </h3>
                        <p className="text-xs text-white/65">
                          {activeModalItem.role} • {activeModalItem.location}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFB800]/15 px-2.5 py-1 text-xs font-bold text-[#FFB800]">
                        <LuStar className="h-3.5 w-3.5 fill-current" />
                        {activeModalItem.rating.toFixed(1)} Verified
                      </span>
                      <span className="rounded-lg bg-[#00D4FF]/15 px-2.5 py-1 text-xs font-bold text-[#00D4FF]">
                        {activeModalItem.projectBuilt}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-white/85">
                      &ldquo;{activeModalItem.quote}&rdquo;
                    </p>

                    <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs">
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/45">
                          Before Course
                        </span>
                        <p className="mt-0.5 text-white/75">
                          {activeModalItem.beforeAfter.before}
                        </p>
                      </div>
                      <div className="border-t border-white/10 pt-2">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#00D4FF]">
                          After Course
                        </span>
                        <p className="mt-0.5 flex items-center gap-1.5 font-semibold text-white">
                          <LuCircleCheck className="h-3.5 w-3.5 shrink-0 text-[#00D4FF]" />
                          <span>{activeModalItem.beforeAfter.after}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <MagneticButton
                    onClick={() => {
                      handleCloseModal();
                      if (typeof onEnrollClick === 'function') {
                        onEnrollClick();
                      }
                    }}
                    shine
                    className="btn-3d-primary group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white sm:text-sm"
                  >
                    <LuRocket className="relative z-10 h-4 w-4" />
                    <span className="relative z-10">
                      Enroll Now • {priceLabel}
                    </span>
                    <LuArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-[5px]" />
                  </MagneticButton>
                </div>
              </div>

              {/* Bottom Quick Story Switcher */}
              <div className="border-t border-white/10 bg-white/4 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                  <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider text-white/45">
                    All Stories:
                  </span>
                  {VIDEO_TESTIMONIALS.map((story) => {
                    const isCurrent = story.id === activeModalItem.id;
                    return (
                      <button
                        key={story.id}
                        type="button"
                        onClick={() => {
                          hasStartedRef.current[story.id] = true;
                          setModalId(story.id);
                          setModalPlaying(true);
                        }}
                        className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all ${
                          isCurrent
                            ? 'border-[#00D4FF]/60 bg-[#00D4FF]/15 text-white'
                            : 'border-white/10 bg-white/5 text-white/65 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br ${story.accent} text-[9px] font-extrabold text-white`}
                        >
                          {story.initials}
                        </span>
                        <span>{story.name.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
