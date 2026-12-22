import { BadgeCheck, Ship } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const carrierMarks = [
  {
    name: 'Maersk and Hapag-Lloyd',
    type: 'Ocean carrier partners',
    image: '/GEMINI.png',
    className: 'h-24 w-[26rem]',
  },
  {
    name: 'Hapag-Lloyd',
    type: 'Ocean carrier partner',
    image: '/images_-_2026-12-22T105637.575.jpeg',
    className: 'h-24 w-[26rem]',
  },
];

export function Partners() {
  const marqueeItems = [...carrierMarks, ...carrierMarks];

  return (
    <section id="partners" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Partners & Accreditations"
          title="Trusted carrier relationships and recognised industry standards"
          intro="Our Lagos operations are supported by established ocean-carrier relationships and recognised logistics, moving and compliance organisations."
        />

        <div className="relative mt-12 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
          <div className="flex w-max animate-marquee gap-5">
            {marqueeItems.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex w-[28rem] shrink-0 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-7 py-6 shadow-sm"
              >
                <img
                  src={partner.image}
                  alt={`${partner.name} logo`}
                  className={`${partner.className} max-w-full object-contain`}
                />
                <div className="mt-3 flex items-center gap-2 text-center">
                  <Ship className="h-4 w-4 text-brand-600" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {partner.type}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid items-center gap-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-[minmax(0,1fr)_auto] md:p-8">
          <div>
            <div className="flex items-center gap-2">
              <BadgeCheck className="h-5 w-5 text-brand-600" />
              <p className="font-display text-lg font-bold text-slate-900">Accreditations & partnerships</p>
            </div>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              FIAM, Bureau Veritas, WACO, IATA, TRACE, EcoVadis and AEO marks supplied by
              LMD International Logistics.
            </p>
          </div>
          <img
            src="/accreditations-sprite.webp"
            alt="LMD International Logistics accreditations and partnerships including FIAM, Bureau Veritas, WACO, IATA, TRACE, EcoVadis and AEO"
            loading="lazy"
            className="h-auto w-full max-w-xl rounded-xl bg-white object-contain shadow-sm md:w-[32rem]"
          />
        </div>
      </div>
    </section>
  );
}
