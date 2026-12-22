import { BadgeCheck, Ship } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const partnerMarks = [
  {
    name: 'Hapag-Lloyd',
    type: 'Ocean carrier',
    image: 'https://brandongaille.com/wp-content/uploads/2014/02/Hapag-Lloyd-Company-Logo.png',
  },
  {
    name: 'CMA CGM',
    type: 'Ocean carrier',
    image: 'https://brandongaille.com/wp-content/uploads/2014/02/CMA-CGM-Company-Logo.jpg',
  },
  {
    name: 'Great Eastern',
    type: 'Shipping partner',
    image: 'https://www.baliprocargo.com/wp-content/uploads/2022/03/Great_Eastern_logo.svg_.png',
  },
  {
    name: 'DHL',
    type: 'Logistics network',
    image: 'https://www.baliprocargo.com/wp-content/uploads/2022/03/dhl.png',
  },
  {
    name: 'Ocean Network Express',
    type: 'Ocean carrier',
    image: 'https://www.baliprocargo.com/wp-content/uploads/2022/03/one-line.png',
  },
  {
    name: 'Bali Pro Sourcing',
    type: 'Partner mark',
    image: 'https://www.baliprocargo.com/wp-content/uploads/2022/03/Watermark.png',
  },
];

export function Partners() {
  const marqueeItems = [...partnerMarks, ...partnerMarks];

  return (
    <section id="partners" className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Partners & Accreditations"
          title="Trusted carrier relationships and recognised industry standards"
          intro="Our Lagos operations are supported by established logistics relationships and recognised industry organisations."
        />

        <div className="relative mt-9 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-20" />
          <div className="flex w-max animate-marquee gap-3 sm:gap-4">
            {marqueeItems.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex w-52 shrink-0 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm sm:w-56"
              >
                <div className="flex h-12 w-full items-center justify-center">
                  <img
                    src={partner.image}
                    alt={`${partner.name} logo`}
                    className="h-11 max-w-40 object-contain"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <p className="mt-2 text-xs font-bold text-slate-800">{partner.name}</p>
                <div className="mt-1.5 flex items-center gap-1.5 text-center">
                  <Ship className="h-3.5 w-3.5 text-brand-600" />
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {partner.type}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid items-center gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-[minmax(0,1fr)_auto] md:p-7">
          <div>
            <div className="flex items-center gap-2">
              <BadgeCheck className="h-5 w-5 text-brand-600" />
              <p className="font-display text-lg font-bold text-slate-900">Accreditations & industry recognition</p>
            </div>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              Accreditation and industry marks supplied for LMD International Logistics.
            </p>
          </div>
          <img
            src="https://www.creseada.com/images/accreditations-sprite.webp"
            alt="LMD International Logistics accreditations and industry marks"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-auto w-full max-w-md rounded-xl bg-white object-contain shadow-sm md:w-96"
          />
        </div>
      </div>
    </section>
  );
}
