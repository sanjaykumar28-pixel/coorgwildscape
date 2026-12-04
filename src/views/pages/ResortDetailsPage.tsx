import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { getRelatedResorts, getResortBySlug } from '../../controllers/resort.controller';
import { getResortEnquiryUrl } from '../../services/whatsapp.service';
import { ResortCard } from '../components/ResortCard';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ContactCTA } from '../components/ContactCTA';
import { RevealAnimation } from '../components/RevealAnimation';

export function ResortDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const resort = slug ? getResortBySlug(slug) : undefined;

  useDocumentTitle(
    resort ? `${resort.displayTitle}` : 'Stay Not Found',
    resort?.shortDescription
  );

  if (!resort) {
    return (
      <section className="pt-36 pb-28 px-5 text-center bg-[#F7F6F2]">
        <h1 className="font-display text-4xl font-semibold text-[#161B17]">Stay Not Found</h1>
        <p className="mt-3 text-base text-[#4E5850]">
          This stay listing could not be located. Browse our Madikeri stays instead.
        </p>
        <Link
          to="/resorts"
          className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#161B17] text-white text-xs font-semibold uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Resorts &amp; Stays
        </Link>
      </section>
    );
  }

  const related = getRelatedResorts(resort.slug, 2);

  return (
    <>
      <section className="relative pt-32 pb-16 sm:pt-44 sm:pb-24 bg-[#0C140F] text-[#F2F1EC] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={resort.heroImage}
            alt={resort.name}
            objectPosition={resort.imagePosition}
            priority
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C140F] via-[#0C140F]/55 to-[#0C140F]/75" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <Link
            to="/resorts"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#D4DBD6] hover:text-white mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Resorts &amp; Stays
          </Link>

          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#E88554] mb-2">
            {resort.category} · {resort.location}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] max-w-4xl display-balance">
            {resort.displayTitle}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#D4DBD6] max-w-2xl leading-relaxed">
            {resort.shortDescription}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-8 space-y-12">
            <RevealAnimation>
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#161B17]">
                  {resort.category === 'Glass House' ? 'Room Overview' : 'About This Stay'}
                </h2>
                <p className="mt-4 text-base text-[#4E5850] leading-relaxed">
                  {resort.description}
                </p>

                {resort.overviewSpecs && resort.overviewSpecs.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {resort.overviewSpecs.map((spec) => (
                      <div
                        key={spec.label}
                        className="p-4 bg-white border border-[#161B17]/10 rounded-sm"
                      >
                        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#1F4D36] mb-1">
                          {spec.label}
                        </p>
                        <p className="text-sm font-medium text-[#161B17] leading-snug">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.05}>
              <div className="pt-8 border-t border-[#161B17]/10 space-y-8">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#161B17]">
                    Amenities &amp; Facilities
                  </h2>
                </div>

                {resort.amenityGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#1F4D36]">
                      {group.title}
                    </h3>
                    {group.subtitle && (
                      <p className="mt-1.5 text-sm text-[#4E5850]">{group.subtitle}</p>
                    )}

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#161B17]">
                      {group.items.map((item, idx) => (
                        <div
                          key={`${group.title}-${idx}`}
                          className="p-4 bg-white border border-[#161B17]/10 rounded-sm"
                        >
                          {item.label && (
                            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#D95D24] mb-1">
                              {item.label}
                            </p>
                          )}
                          <p className="text-sm text-[#4E5850] leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </RevealAnimation>

            {resort.galleryItems.length > 0 && (
              <RevealAnimation delay={0.08}>
                <div className="pt-8 border-t border-[#161B17]/10">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#161B17] mb-5">
                    Stay Gallery ({resort.galleryItems.length} Photos)
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {resort.galleryItems.map((item, idx) => (
                      <figure
                        key={`${item.src}-${idx}`}
                        className="group overflow-hidden rounded-sm bg-white border border-[#161B17]/10"
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-[#121C16]">
                          <ImageWithFallback
                            src={item.src}
                            alt={`${resort.name} — ${item.caption}`}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </div>
                        <figcaption className="px-4 py-3 text-xs text-[#4E5850] leading-relaxed">
                          {item.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </RevealAnimation>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#161B17]/10 rounded-sm p-6 space-y-5 lg:sticky lg:top-28">
              <h3 className="font-display text-2xl font-semibold text-[#161B17]">
                Enquire About This Stay
              </h3>

              <div className="space-y-4 text-sm text-[#4E5850] border-t border-[#161B17]/10 pt-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D95D24] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#161B17]">Location</p>
                    <p className="mt-0.5">{resort.location}</p>
                  </div>
                </div>

                <div>
                  <p className="font-medium text-[#161B17] mb-1">Designed For</p>
                  <p className="text-xs text-[#525B53] leading-relaxed">
                    {resort.idealFor}
                  </p>
                </div>

                <div>
                  <p className="font-medium text-[#161B17] mb-1.5">Nearby Attractions</p>
                  <p className="text-xs text-[#525B53] leading-relaxed">
                    {resort.nearbyAttractions.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <a
                  href={getResortEnquiryUrl(resort.name, resort.location)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-[#D95D24] hover:bg-[#C04D19] text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Enquire on WhatsApp
                </a>

                <a
                  href={resort.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-[#161B17]/20 hover:border-[#161B17] text-[#161B17] text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  View Area on Maps
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16 sm:py-20 bg-[#EEECe5]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <h2 className="font-display text-3xl font-semibold text-[#161B17] mb-8">
              Explore Our Other Madikeri Stay
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
              {related.map((item) => (
                <ResortCard key={item.id} resort={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCTA />
    </>
  );
}
