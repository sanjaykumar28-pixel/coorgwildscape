import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Compass, Pause, Play } from 'lucide-react';
import { ON_THE_TRAIL_ROUTES, SafariTrailRoute } from '../../data/safaris';
import { ImageWithFallback } from './ImageWithFallback';
import { RevealAnimation } from './RevealAnimation';

const TRANSITION_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function JeepIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Roll cage & windshield */}
      <path
        d="M14 14V7C14 5.89543 14.8954 5 16 5H34L39 14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 5V14"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Spare tire on back */}
      <rect
        x="4"
        y="12"
        width="4.5"
        height="11"
        rx="1.5"
        fill="#D95D24"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      {/* Main 4x4 Jeep Body */}
      <path
        d="M9 14H48C51.5 14 54.5 16.2 55.5 19.5L56.5 23.5C56.8 24.6 56 25.5 54.9 25.5H8.5V14H9Z"
        fill="#D95D24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Headlight */}
      <circle cx="54" cy="19.5" r="2" fill="#FDE68A" />
      {/* Front & Rear Wheels */}
      <circle cx="17.5" cy="26.5" r="5.5" fill="#0C140F" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="17.5" cy="26.5" r="2" fill="#E88554" />
      <circle cx="45.5" cy="26.5" r="5.5" fill="#0C140F" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="45.5" cy="26.5" r="2" fill="#E88554" />
    </svg>
  );
}

export function OnTheTrailShowcase() {
  const trail1 = ON_THE_TRAIL_ROUTES[0];
  const trail2 = ON_THE_TRAIL_ROUTES[1];

  return (
    <div className="space-y-12">
      {/* 1st Trail of Jeep Safari */}
      <RevealAnimation>
        <InteractiveTrailCard trail={trail1} trailNumber={1} />
      </RevealAnimation>

      {/* 2nd Trail of Jeep Safari (Highlighted) */}
      <RevealAnimation delay={0.08}>
        <InteractiveTrailCard trail={trail2} trailNumber={2} />
      </RevealAnimation>
    </div>
  );
}

interface InteractiveTrailCardProps {
  trail: SafariTrailRoute;
  trailNumber: 1 | 2;
}

function InteractiveTrailCard({ trail, trailNumber }: InteractiveTrailCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeStop, setActiveStop] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (shouldReduceMotion || !isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStop((prev) => (prev + 1) % trail.stops.length);
    }, trailNumber === 1 ? 3200 : 2800);
    return () => window.clearInterval(timer);
  }, [isPlaying, shouldReduceMotion, trail.stops.length, trailNumber]);

  const isTwoStops = trail.stops.length === 2;

  const waypointPositions = isTwoStops
    ? [
        { xPct: 16, yPx: 64 },
        { xPct: 84, yPx: 26 },
      ]
    : [
        { xPct: 8, yPx: 66 },
        { xPct: 36, yPx: 30 },
        { xPct: 64, yPx: 54 },
        { xPct: 92, yPx: 22 },
      ];

  const svgPath = isTwoStops
    ? 'M 160 66 C 380 66, 620 26, 840 26'
    : 'M 80 72 C 180 72, 240 32, 360 32 C 470 32, 530 60, 640 60 C 750 60, 810 24, 920 24';

  const currentPos = waypointPositions[activeStop] ?? waypointPositions[0];
  const progressRatio = activeStop / Math.max(1, trail.stops.length - 1);
  const currentStopData = trail.stops[activeStop] ?? trail.stops[0];
  const totalStopsLabel = String(trail.stops.length).padStart(2, '0');

  return (
    <article
      className={`relative bg-[#0C140F] text-[#F2F1EC] rounded-sm p-6 sm:p-10 overflow-hidden ${
        trail.highlighted
          ? 'border border-[#E88554]/60 shadow-xl'
          : 'border border-[#F2F1EC]/15 shadow-md'
      }`}
    >
      {/* Ambient Highlight Glow on Highlighted Trail */}
      {trail.highlighted && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[#D95D24]/22 blur-3xl"
        />
      )}

      <div className="relative z-10">
        {/* Trail Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-[#F2F1EC]/12">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#E88554] mb-2.5">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-semibold uppercase tracking-[0.16em]">
                {trail.badge}
              </span>
              <span aria-hidden="true" className="text-[#F2F1EC]/30">·</span>
              <span className="text-[#B8C2BA]">{trail.duration}</span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F1EC] leading-[1.1] display-balance">
              {trail.title}
            </h3>

            <p className="mt-3.5 text-sm sm:text-base text-[#D4DBD6] leading-relaxed max-w-2xl">
              {trail.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="self-start lg:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#131E17] border border-[#E88554]/45 hover:border-[#E88554] text-xs font-semibold uppercase tracking-[0.12em] text-[#F2F1EC] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-[#E88554]" aria-hidden="true" />
                Pause Jeep Trail
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-[#E88554]" aria-hidden="true" />
                Drive Jeep Trail
              </>
            )}
          </button>
        </div>

        {/* Live Animated 4x4 Jeep Traveling Along Elevation Ridge Path */}
        <div className="mt-8 bg-[#131E17] border border-[#F2F1EC]/12 rounded-sm p-5 sm:p-7">
          <div className="flex items-center justify-between text-xs text-[#A6B0A8] mb-4">
            <span className="uppercase tracking-[0.14em] font-medium text-[#E88554]">
              Live Trail Route · Select Any Stop to Drive
            </span>
            <span className="font-mono-tabular">
              Stop {String(activeStop + 1).padStart(2, '0')} / {totalStopsLabel} — {currentStopData.name}
            </span>
          </div>

          {/* Winding Mountain Trail SVG + Moving 4x4 Jeep */}
          <div className="relative h-28 sm:h-32 w-full select-none">
            <svg
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
              aria-hidden="true"
            >
              {/* Base dashed trail path */}
              <path
                d={svgPath}
                fill="none"
                stroke="rgba(242, 241, 236, 0.18)"
                strokeWidth="3"
                strokeDasharray="8 8"
              />
              {/* Animated active amber progress trail */}
              <motion.path
                d={svgPath}
                fill="none"
                stroke="#E88554"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0.02 }}
                animate={{ pathLength: Math.max(0.02, progressRatio) }}
                transition={{ duration: 1.0, ease: TRANSITION_EASE }}
              />
            </svg>

            {/* Waypoint Pins along the SVG path */}
            {trail.stops.map((stop, idx) => {
              const pos = waypointPositions[idx];
              const isReached = idx <= activeStop;
              const isCurrent = idx === activeStop;
              return (
                <button
                  key={stop.name}
                  type="button"
                  onClick={() => {
                    setActiveStop(idx);
                    setIsPlaying(false);
                  }}
                  aria-label={`Jump jeep to Stop ${idx + 1}: ${stop.name}`}
                  style={{ left: `${pos.xPct}%`, top: `${pos.yPx}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-none"
                >
                  <span
                    className={`block w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                      isCurrent
                        ? 'bg-[#D95D24] border-white scale-125 shadow-[0_0_14px_rgba(232,133,84,0.85)]'
                        : isReached
                          ? 'bg-[#E88554] border-[#0C140F]'
                          : 'bg-[#0C140F] border-[#F2F1EC]/45 group-hover:border-[#E88554]'
                    }`}
                  />
                  <span
                    className={`hidden sm:block absolute left-1/2 -translate-x-1/2 top-6 whitespace-nowrap text-[11px] font-medium transition-colors ${
                      isCurrent ? 'text-[#F2F1EC] font-semibold' : 'text-[#A6B0A8]'
                    }`}
                  >
                    0{idx + 1}. {stop.name}
                  </span>
                </button>
              );
            })}

            {/* Animated Traveling 4x4 Jeep */}
            <motion.div
              className="absolute pointer-events-none z-20 -translate-x-1/2 -translate-y-1/2 text-[#F2F1EC]"
              animate={{
                left: `${currentPos.xPct}%`,
                top: `${Math.max(12, currentPos.yPx - 16)}%`,
              }}
              transition={{ duration: 1.0, ease: TRANSITION_EASE }}
            >
              <motion.div
                animate={
                  shouldReduceMotion || !isPlaying
                    ? undefined
                    : { y: [0, -2.5, 0], rotate: [-1.5, 1.5, -1.5] }
                }
                transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
              >
                <JeepIcon className="w-12 h-8 sm:w-14 sm:h-9 drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Interactive Waypoint Itinerary + Synchronized Photo Stage */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center gap-3">
            {trail.stops.map((stop, idx) => {
              const isActive = idx === activeStop;
              return (
                <button
                  key={stop.name}
                  type="button"
                  onClick={() => {
                    setActiveStop(idx);
                    setIsPlaying(false);
                  }}
                  className={`text-left p-4 rounded-sm border transition-all duration-300 cursor-pointer flex items-start gap-3.5 ${
                    isActive
                      ? 'bg-[#131E17] border-[#E88554] shadow-sm'
                      : 'bg-[#131E17]/45 border-[#F2F1EC]/10 hover:border-[#F2F1EC]/25'
                  }`}
                >
                  <span
                    className={`font-mono-tabular text-xs font-semibold px-2 py-1 rounded-sm shrink-0 ${
                      isActive
                        ? 'bg-[#D95D24] text-white'
                        : 'bg-[#0C140F] text-[#A6B0A8]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`font-display text-xl font-semibold leading-snug ${
                        isActive ? 'text-[#F2F1EC]' : 'text-[#D4DBD6]'
                      }`}
                    >
                      {stop.name}
                    </p>
                    <p className="mt-1 text-xs text-[#A6B0A8] leading-relaxed">
                      {stop.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 relative min-h-[280px] aspect-[16/10] lg:aspect-auto overflow-hidden rounded-sm bg-[#131E17] border border-[#F2F1EC]/12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStopData.slug}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.45, ease: TRANSITION_EASE }}
                className="absolute inset-0"
              >
                <ImageWithFallback
                  src={currentStopData.image}
                  alt={currentStopData.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C140F]/90 via-[#0C140F]/30 to-transparent" />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-xs text-[#E88554] mb-1">
                  Stop 0{activeStop + 1} of {totalStopsLabel} · Trail {trailNumber}
                  {trail.highlighted ? ' Highlight' : ''}
                </p>
                <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#F2F1EC]">
                  {currentStopData.name}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-[#D4DBD6] max-w-md">
                  {currentStopData.detail}
                </p>
              </div>

              <Link
                to={`/jeep-safari/${currentStopData.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#D95D24] hover:bg-[#C04D19] text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0"
              >
                View Stop Details
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
