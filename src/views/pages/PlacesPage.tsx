import { Link } from 'react-router-dom';
import { ArrowRight, Car, MessageCircle, RotateCcw } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useFilters } from '../../hooks/useFilters';
import {
  DESTINATION_CATEGORIES,
  filterDestinations,
} from '../../controllers/destination.controller';
import { DestinationCategory } from '../../models/destination.model';
import { COORG_MEDIA } from '../../data/media';
import { getGeneralEnquiryUrl } from '../../services/whatsapp.service';
import { BUSINESS_CONFIG } from '../../config/business';
import { SearchBar } from '../components/SearchBar';
import { CategoryFilter } from '../components/CategoryFilter';
import { DestinationCard } from '../components/DestinationCard';
import { RevealAnimation } from '../components/RevealAnimation';

export function PlacesPage() {
  useDocumentTitle(
    'Explore Coorg Destinations',
    'Discover top tourist places in Coorg including Mandalpatti, Abbey Falls, Talacauvery, Raja’s Seat, Dubare, and Madikeri Fort.'
  );

  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    resetFilters,
    hasActiveFilters,
  } = useFilters<DestinationCategory>('All');

  const filtered = filterDestinations(searchQuery, selectedCategory);

  const scrollToTaxiServices = () => {
    const target = document.getElementById('coorg-taxi-services');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 bg-[#0C140F] text-[#F2F1EC] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={COORG_MEDIA.tadiandamolRidge}
            alt="Rolling emerald hills of Kodagu"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C140F]/70 via-[#0C140F]/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C140F]/65 via-[#0C140F]/25 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E88554] mb-3">
            Explore Coorg
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] max-w-3xl display-balance">
            Mountains, Waterfalls & Heritage Across Kodagu
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#D4DBD6] max-w-2xl leading-relaxed">
            Browse iconic viewpoints, monsoon cascades, sacred river confluences, and
            historic fortresses across Madikeri, Kushalnagar, and South Kodagu.
          </p>
        </div>
      </section>

      {/* Search & Filter Controls + Grid */}
      <section className="py-14 sm:py-20 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-[#161B17]/10">
            <CategoryFilter
              categories={DESTINATION_CATEGORIES}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search destinations or towns…"
              ariaLabel="Search Coorg destinations"
            />
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-[#525B53]">
            <span>
              Showing <strong className="text-[#161B17]">{filtered.length}</strong>{' '}
              {filtered.length === 1 ? 'destination' : 'destinations'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 font-medium text-[#D95D24] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Clear filters
              </button>
            )}
          </div>

          {filtered.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((destination, idx) => (
                <RevealAnimation key={destination.id} delay={(idx % 3) * 0.05} className="h-full">
                  <DestinationCard destination={destination} />
                </RevealAnimation>
              ))}
            </div>
          ) : (
            <div className="mt-12 py-16 px-6 text-center bg-white border border-[#161B17]/10 rounded-sm">
              <p className="font-display text-2xl font-semibold text-[#161B17]">
                No destinations matched your filter
              </p>
              <p className="mt-2 text-sm text-[#525B53]">
                Try clearing your search term or selecting a different Kodagu category.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 px-5 py-2.5 rounded-sm bg-[#161B17] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Highlighted Coorg Taxi Services Section */}
      <section
        id="coorg-taxi-services"
        className="scroll-mt-24 py-16 sm:py-24 bg-[#0C140F] text-[#F2F1EC] border-t border-[#F2F1EC]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <RevealAnimation>
            <div className="relative bg-[#131E17] border border-[#E88554]/45 rounded-sm p-8 sm:p-12 lg:p-14 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[#D95D24]/18 blur-3xl"
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase text-[#E88554]">
                    <Car className="w-4 h-4" aria-hidden="true" />
                    <span>Coorg Sightseeing Taxi Services</span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F1EC] leading-[1.1] display-balance">
                    Explore More of Coorg with Our Taxi Services!
                  </h2>

                  <p className="text-base text-[#D4DBD6] leading-relaxed">
                    The destinations featured above are just a glimpse of what Coorg has to
                    offer. From hidden waterfalls and breathtaking viewpoints to beautiful
                    coffee plantations, scenic hilltops, and offbeat destinations, there is
                    so much more to discover in the Scotland of India!
                  </p>

                  <p className="text-base text-[#D4DBD6] leading-relaxed">
                    <strong className="text-[#F2F1EC] font-semibold">
                      Want to explore Coorg at your own pace?
                    </strong>{' '}
                    We provide convenient taxi services to help you visit your favourite
                    tourist destinations comfortably.
                  </p>

                  <p className="text-base text-[#D4DBD6] leading-relaxed">
                    Whether you are travelling solo, with family, or in a group, we can
                    arrange suitable vehicles based on your requirements and seating
                    capacity.
                  </p>

                  <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    {[
                      '01. Solo Travellers',
                      '02. Family Trips',
                      '03. Group Tours',
                      '04. Custom Seating',
                    ].map((item) => (
                      <div
                        key={item}
                        className="py-2.5 px-3 bg-[#0C140F]/75 border border-[#F2F1EC]/12 rounded-sm font-medium text-[#F2F1EC]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#0C140F] border border-[#E88554]/45 rounded-sm p-6 sm:p-8 space-y-5">
                  <p className="text-sm sm:text-base text-[#D4DBD6] leading-relaxed">
                    Sit back, enjoy the scenic routes, and let us make your Coorg journey
                    memorable!
                  </p>

                  <div className="pt-4 border-t border-[#F2F1EC]/12">
                    <p className="font-display text-xl sm:text-2xl font-semibold text-[#E88554] leading-snug display-balance">
                      Contact Us Today to Arrange Your Coorg Sightseeing Taxi!
                    </p>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-3">
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-[#D95D24] hover:bg-[#C04D19] text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
                    >
                      Contact Us Today
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>

                    <a
                      href={getGeneralEnquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-[#F2F1EC]/25 hover:border-[#E88554] text-[#F2F1EC] text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#E88554]" aria-hidden="true" />
                      WhatsApp: {BUSINESS_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </RevealAnimation>
        </div>
      </section>

      {/* Floating Taxi Service Available button positioned directly above WhatsApp Us */}
      <button
        type="button"
        onClick={scrollToTaxiServices}
        aria-label="Scroll to Coorg Sightseeing Taxi Services"
        className="fixed bottom-[4.75rem] right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#D95D24] hover:bg-[#161B17] text-white shadow-lg border border-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E88554]"
      >
        <Car className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="text-xs font-semibold tracking-wide whitespace-nowrap">
          Taxi Service Available
        </span>
      </button>
    </>
  );
}
