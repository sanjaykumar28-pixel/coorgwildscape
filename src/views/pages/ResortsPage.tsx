import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Maximize2,
  X,
} from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { getAllResorts } from '../../controllers/resort.controller';
import { Resort, ResortCategory, ResortGalleryItem } from '../../models/resort.model';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { RevealAnimation } from '../components/RevealAnimation';

type StayFilter = 'All' | ResortCategory;

interface LightboxState {
  resortName: string;
  items: ResortGalleryItem[];
  index: number;
}

const TRANSITION_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ResortsPage() {
  useDocumentTitle(
    'Resorts & Stays in Madikeri, Coorg | Kootuholey River Side Home Stay & Crystal Leaf Estate',
    'Book a peaceful riverside stay at Kootuholey River Side Home Stay near Kootuhole Dam or wake up to misty hills at Crystal Leaf Estate – Glass House in Galibeedu, Madikeri.'
  );

  const stays = getAllResorts();
  const shouldReduceMotion = useReducedMotion();
  const [selectedFilter, setSelectedFilter] = useState<StayFilter>('All');
  const [expandedStayId, setExpandedStayId] = useState<string | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<Record<string, number>>(() =>
    Object.fromEntries(stays.map((stay) => [stay.id, 0]))
  );
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const visibleStays =
    selectedFilter === 'All'
      ? stays
      : stays.filter((stay) => stay.category === selectedFilter);

  const expandedStay = visibleStays.find((stay) => stay.id === expandedStayId) ?? null;

  const setPhotoForStay = (stayId: string, nextIndex: number, total: number) => {
    const normalized = ((nextIndex % total) + total) % total;
    setActivePhotoIndex((prev) => ({ ...prev, [stayId]: normalized }));
  };

  const handleFilterChange = (tab: StayFilter) => {
    setSelectedFilter(tab);
    if (tab !== 'All') {
      const stillVisible = stays.some(
        (stay) => stay.id === expandedStayId && stay.category === tab
      );
      if (!stillVisible) {
        setExpandedStayId(null);
      }
    }
  };

  const handleToggleViewMore = (stayId: string) => {
    const willOpen = expandedStayId !== stayId;
    setExpandedStayId(willOpen ? stayId : null);

    if (willOpen) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const panel = document.getElementById('expanded-stay-details');
          if (panel) {
            panel.scrollIntoView({
              behavior: shouldReduceMotion ? 'auto' : 'smooth',
              block: 'start',
            });
          }
        }, 80);
      });
    }
  };

  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightbox(null);
      } else if (event.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.items.length }
            : null
        );
      } else if (event.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox]);

  return (
    <>
      {/* Editorial Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-44 sm:pb-24 bg-[#0C140F] text-[#F2F1EC] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/stays/crystal-leaf-01.jpg"
            alt="Crystal Leaf Estate – Glass House illuminated at twilight in Galibeedu, Madikeri"
            className="h-full w-full object-cover object-center animate-slow-pan"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C140F]/75 via-[#0C140F]/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C140F]/70 via-[#0C140F]/25 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: TRANSITION_EASE }}
          >
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E88554] mb-3">
              Resorts &amp; Stays · Madikeri, Coorg
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] max-w-3xl display-balance">
              Riverside Calm &amp; Glass-Walled Estate Living
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#D4DBD6] max-w-2xl leading-relaxed">
              Explore peaceful stays in Madikeri—from riverside hospitality near
              Kootuhole Dam to panoramic forest and coffee plantation views at our
              signature Glass House in Galibeedu.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar, Stay Summary Cards & Expandable Full Details */}
      <section className="py-12 sm:py-16 bg-[#F7F6F2] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Filtering Option */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#161B17]/10">
            <div
              role="tablist"
              aria-label="Filter stays by property type"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEECE5] border border-[#161B17]/10 rounded-sm self-start"
            >
              {(['All', 'Home Stay', 'Glass House'] as StayFilter[]).map((tab) => {
                const isActive = selectedFilter === tab;
                const label =
                  tab === 'All'
                    ? 'All Stays (02)'
                    : tab === 'Home Stay'
                      ? 'Home Stay'
                      : 'Glass House';
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(tab)}
                    className={`relative px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24] ${
                      isActive
                        ? 'text-[#F7F6F2]'
                        : 'text-[#4E5850] hover:text-[#161B17]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="stayCategoryActiveTab"
                        transition={{ duration: 0.28, ease: TRANSITION_EASE }}
                        className="absolute inset-0 bg-[#161B17] rounded-sm"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 text-xs text-[#525B53]">
              <span>Madikeri, Kodagu</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular text-[#161B17] font-medium">
                {visibleStays.length === 1 ? '01 Stay' : '02 Stays'}
              </span>
            </div>
          </div>

          {/* Stay Cards: Image -> Title -> Description -> View More */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFilter}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: TRANSITION_EASE }}
              className={`mt-10 grid gap-8 ${
                visibleStays.length === 1
                  ? 'grid-cols-1 max-w-3xl'
                  : 'grid-cols-1 lg:grid-cols-2'
              }`}
            >
              {visibleStays.map((stay) => {
                const isExpanded = expandedStayId === stay.id;

                return (
                  <article
                    key={stay.id}
                    className={`group flex h-full flex-col bg-white border rounded-sm overflow-hidden transition-all duration-300 ${
                      isExpanded
                        ? 'border-[#D95D24] shadow-sm'
                        : 'border-[#161B17]/10 hover:border-[#161B17]/25'
                    }`}
                  >
                    {/* 1. Image of Resort */}
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#121C16]">
                      <ImageWithFallback
                        src={stay.heroImage}
                        alt={stay.displayTitle}
                        objectPosition={stay.imagePosition}
                        priority
                        fallbackTitle={stay.name}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    {/* 2. Title, 3. Description, 4. View More */}
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <div className="flex items-center gap-2 text-xs text-[#525B53] mb-2.5">
                        <span className="font-semibold uppercase tracking-[0.12em] text-[#1F4D36]">
                          {stay.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{stay.location}</span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#161B17] leading-snug display-balance">
                        {stay.displayTitle}
                      </h2>

                      <p className="mt-3.5 mb-6 text-sm sm:text-[15px] text-[#4E5850] leading-relaxed">
                        {stay.shortDescription}
                      </p>

                      <div className="mt-auto pt-6 border-t border-[#161B17]/10 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => handleToggleViewMore(stay.id)}
                          aria-expanded={isExpanded}
                          aria-controls="expanded-stay-details"
                          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24] ${
                            isExpanded
                              ? 'bg-[#D95D24] text-white hover:bg-[#C04D19]'
                              : 'bg-[#161B17] text-[#F7F6F2] hover:bg-[#D95D24]'
                          }`}
                        >
                          <span>{isExpanded ? 'Hide Details' : 'View more'}</span>
                          {isExpanded ? (
                            <ChevronDown
                              className="w-3.5 h-3.5 rotate-180 transition-transform duration-300"
                              aria-hidden="true"
                            />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>

                        <span className="font-mono-tabular text-xs text-[#525B53]">
                          {stay.galleryItems.length} Photos
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Expanded Full Information & Picture Gallery */}
          <AnimatePresence mode="wait">
            {expandedStay && (
              <motion.div
                id="expanded-stay-details"
                key={expandedStay.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
                transition={{ duration: 0.4, ease: TRANSITION_EASE }}
                className="mt-12 scroll-mt-24 bg-white border border-[#161B17]/12 rounded-sm overflow-hidden"
              >
                <ExpandedStayPanel
                  stay={expandedStay}
                  currentPhotoIdx={activePhotoIndex[expandedStay.id] ?? 0}
                  onSelectPhoto={(idx) =>
                    setPhotoForStay(
                      expandedStay.id,
                      idx,
                      expandedStay.galleryItems.length
                    )
                  }
                  onOpenLightbox={(idx) =>
                    setLightbox({
                      resortName: expandedStay.name,
                      items: expandedStay.galleryItems,
                      index: idx,
                    })
                  }
                  onClose={() => setExpandedStayId(null)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Highlighted Custom Accommodation Assistance Section */}
      <section className="py-16 sm:py-24 bg-[#0C140F] text-[#F2F1EC] border-t border-[#F2F1EC]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <RevealAnimation>
            <div className="relative bg-[#131E17] border border-[#E88554]/35 rounded-sm p-8 sm:p-12 lg:p-14 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[#D95D24]/15 blur-3xl"
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E88554]">
                    Custom Stay Assistance · Across Kodagu
                  </p>

                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F1EC] leading-[1.1] display-balance">
                    Looking for More Stay Options in Coorg?
                  </h2>

                  <p className="text-base text-[#D4DBD6] leading-relaxed">
                    The stays featured on our website are just a few of the accommodation
                    options available through us. If you&apos;re looking for something different,
                    we can help you find the right place for your trip.
                  </p>

                  <p className="text-base text-[#D4DBD6] leading-relaxed">
                    Whether you prefer a luxury resort, a comfortable hotel, a budget-friendly
                    lodge, or a peaceful homestay, we can help you explore suitable
                    accommodation options across Coorg.
                  </p>

                  <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-[#D4DBD6]">
                    {[
                      '01. Luxury Resorts',
                      '02. Comfortable Hotels',
                      '03. Budget Lodges',
                      '04. Peaceful Homestays',
                    ].map((item) => (
                      <div
                        key={item}
                        className="py-2.5 px-3 bg-[#0C140F]/70 border border-[#F2F1EC]/10 rounded-sm font-medium text-[#F2F1EC]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#0C140F] border border-[#E88554]/40 rounded-sm p-6 sm:p-8 space-y-5">
                  <p className="text-sm sm:text-base text-[#D4DBD6] leading-relaxed">
                    <strong className="text-[#F2F1EC] font-semibold">
                      Can&apos;t find what you&apos;re looking for? Get in touch with us!
                    </strong>{' '}
                    We&apos;ll be happy to assist you in finding a stay that matches your
                    preferences and budget.
                  </p>

                  <div className="pt-4 border-t border-[#F2F1EC]/12">
                    <p className="font-display text-xl sm:text-2xl font-semibold text-[#E88554] leading-snug display-balance">
                      Contact Us Today and Let Us Help You Plan a Comfortable Stay in Coorg!
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      to="/contact"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-[#D95D24] hover:bg-[#C04D19] text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
                    >
                      Contact Us Today
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </RevealAnimation>
        </div>
      </section>

      {/* Fullscreen Photo Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${lightbox.resortName} photo gallery`}
            className="fixed inset-0 z-50 bg-[#080E0A]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 text-[#F2F1EC]">
              <div className="min-w-0">
                <p className="text-xs font-mono-tabular text-[#E88554]">
                  {String(lightbox.index + 1).padStart(2, '0')} /{' '}
                  {String(lightbox.items.length).padStart(2, '0')}
                </p>
                <p className="font-display text-xl sm:text-2xl font-semibold truncate">
                  {lightbox.resortName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close gallery"
                className="p-2.5 rounded-sm bg-[#131E17] border border-[#F2F1EC]/15 text-[#F2F1EC] hover:border-[#E88554] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 my-4 flex items-center justify-center min-h-0">
              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          index:
                            (prev.index - 1 + prev.items.length) %
                            prev.items.length,
                        }
                      : null
                  )
                }
                aria-label="Previous photo"
                className="absolute left-0 sm:left-4 z-10 p-3 rounded-sm bg-[#0C140F]/80 border border-[#F2F1EC]/15 text-[#F2F1EC] hover:border-[#E88554] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={lightbox.items[lightbox.index].src}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.24, ease: TRANSITION_EASE }}
                  className="max-h-full max-w-5xl w-full flex flex-col items-center justify-center"
                >
                  <img
                    src={lightbox.items[lightbox.index].src}
                    alt={lightbox.items[lightbox.index].caption}
                    referrerPolicy="no-referrer"
                    className="max-h-[65vh] w-auto max-w-full object-contain rounded-sm border border-[#F2F1EC]/10"
                  />
                  <p className="mt-4 text-sm text-[#D4DBD6] text-center max-w-2xl">
                    {lightbox.items[lightbox.index].caption}
                  </p>
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          index: (prev.index + 1) % prev.items.length,
                        }
                      : null
                  )
                }
                aria-label="Next photo"
                className="absolute right-0 sm:right-4 z-10 p-3 rounded-sm bg-[#0C140F]/80 border border-[#F2F1EC]/15 text-[#F2F1EC] hover:border-[#E88554] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1">
              {lightbox.items.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() =>
                    setLightbox((prev) => (prev ? { ...prev, index: idx } : null))
                  }
                  aria-label={`View photo ${idx + 1}`}
                  className={`h-12 w-16 shrink-0 overflow-hidden rounded-sm border transition-all cursor-pointer ${
                    idx === lightbox.index
                      ? 'border-[#D95D24] opacity-100 scale-105'
                      : 'border-[#F2F1EC]/15 opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

interface ExpandedStayPanelProps {
  stay: Resort;
  currentPhotoIdx: number;
  onSelectPhoto: (idx: number) => void;
  onOpenLightbox: (idx: number) => void;
  onClose: () => void;
}

function ExpandedStayPanel({
  stay,
  currentPhotoIdx,
  onSelectPhoto,
  onOpenLightbox,
  onClose,
}: ExpandedStayPanelProps) {
  const shouldReduceMotion = useReducedMotion();
  const activeItem = stay.galleryItems[currentPhotoIdx] || stay.galleryItems[0];

  return (
    <div className="p-6 sm:p-10">
      {/* Expanded Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#161B17]/10">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B53] mb-2">
            <span className="font-semibold uppercase tracking-[0.14em] text-[#1F4D36]">
              {stay.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{stay.location}</span>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#161B17] leading-[1.1] display-balance">
            {stay.displayTitle}
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close stay details"
          className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-[#161B17]/15 hover:border-[#161B17] text-xs font-semibold uppercase tracking-[0.1em] text-[#161B17] transition-colors cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
          Close
        </button>
      </div>

      {/* Interactive Photo Showcase + Overview */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Primary Photo Stage + Full Thumbnail Grid */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#121C16] border border-[#161B17]/10 group">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.src}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35, ease: TRANSITION_EASE }}
                className="h-full w-full"
              >
                <ImageWithFallback
                  src={activeItem.src}
                  alt={`${stay.name} — ${activeItem.caption}`}
                  priority
                  fallbackTitle={stay.name}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0C140F]/85 via-[#0C140F]/40 to-transparent pointer-events-none" />

            <button
              type="button"
              onClick={() => onOpenLightbox(currentPhotoIdx)}
              aria-label={`Open fullscreen gallery for ${stay.name}`}
              className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-2 rounded-sm bg-[#0C140F]/75 hover:bg-[#0C140F] border border-[#F2F1EC]/20 text-xs font-medium text-[#F2F1EC] backdrop-blur-sm transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Full Screen</span>
            </button>

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono-tabular text-[11px] text-[#E88554] mb-0.5">
                  {String(currentPhotoIdx + 1).padStart(2, '0')} /{' '}
                  {String(stay.galleryItems.length).padStart(2, '0')}
                </p>
                <p className="text-xs sm:text-sm text-[#F2F1EC] font-medium truncate">
                  {activeItem.caption}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectPhoto(currentPhotoIdx - 1)}
                  aria-label="Previous photo"
                  className="p-2.5 rounded-sm bg-[#0C140F]/75 hover:bg-[#D95D24] border border-[#F2F1EC]/20 text-[#F2F1EC] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectPhoto(currentPhotoIdx + 1)}
                  aria-label="Next photo"
                  className="p-2.5 rounded-sm bg-[#0C140F]/75 hover:bg-[#D95D24] border border-[#F2F1EC]/20 text-[#F2F1EC] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* All Stay Pictures Strip */}
          <div className="grid grid-cols-5 sm:grid-cols-7 gap-2">
            {stay.galleryItems.map((item, idx) => {
              const isSelected = idx === currentPhotoIdx;
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => onSelectPhoto(idx)}
                  aria-label={`View photo ${idx + 1}: ${item.caption}`}
                  className={`relative aspect-[4/3] overflow-hidden rounded-sm border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24] ${
                    isSelected
                      ? 'border-[#D95D24] ring-1 ring-[#D95D24] opacity-100'
                      : 'border-[#161B17]/15 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Full Property Information & Specs */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#F7F6F2] border border-[#161B17]/10 rounded-sm p-6 sm:p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1F4D36] mb-3">
              {stay.category === 'Glass House' ? 'Room Overview' : 'Property Overview'}
            </p>
            <p className="text-sm sm:text-[15px] text-[#4E5850] leading-relaxed">
              {stay.description}
            </p>

            {stay.overviewSpecs && stay.overviewSpecs.length > 0 && (
              <dl className="mt-6 pt-6 border-t border-[#161B17]/10 space-y-4">
                {stay.overviewSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#525B53] shrink-0">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#161B17] sm:text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-[#161B17]/10 space-y-3">
            <div className="flex items-start gap-2.5 text-xs text-[#525B53]">
              <MapPin className="w-4 h-4 text-[#D95D24] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-[#161B17] font-medium">Location:</strong>{' '}
                {stay.location}
              </span>
            </div>

            <a
              href={stay.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#161B17] hover:text-[#D95D24] transition-colors"
            >
              View Location on Google Maps
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Full Amenities & Facilities Breakdown */}
      <div className="mt-10 pt-8 border-t border-[#161B17]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1F4D36] mb-1.5">
              Amenities &amp; Facilities
            </p>
            <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#161B17]">
              {stay.category === 'Glass House'
                ? 'Room Amenities & Comforts'
                : 'In-Room Comforts & Property Services'}
            </h4>
          </div>
          <p className="text-xs text-[#525B53]">Ideal for {stay.idealFor}</p>
        </div>

        <div
          className={`grid grid-cols-1 ${
            stay.amenityGroups.length > 1 ? 'md:grid-cols-2 gap-8 lg:gap-12' : 'gap-6'
          }`}
        >
          {stay.amenityGroups.map((group) => (
            <div key={group.title}>
              <h5 className="text-sm font-semibold uppercase tracking-[0.1em] text-[#161B17]">
                {group.title}
              </h5>
              {group.subtitle && (
                <p className="mt-1.5 text-sm text-[#525B53]">{group.subtitle}</p>
              )}

              <ul
                className={`mt-4 ${
                  stay.amenityGroups.length === 1
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                    : 'space-y-3'
                }`}
              >
                {group.items.map((item, idx) => (
                  <li
                    key={`${group.title}-${idx}`}
                    className={
                      stay.amenityGroups.length === 1
                        ? 'p-4 bg-[#F7F6F2] border border-[#161B17]/8 rounded-sm'
                        : 'flex items-baseline gap-3 text-sm text-[#4E5850] py-1.5 border-b border-[#161B17]/6 last:border-b-0'
                    }
                  >
                    {item.label ? (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1F4D36] mb-1">
                          {item.label}
                        </p>
                        <p className="text-sm text-[#4E5850] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ) : (
                      <>
                        <span
                          className="font-mono-tabular text-[11px] text-[#D95D24] shrink-0"
                          aria-hidden="true"
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="leading-relaxed">{item.detail}</span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
