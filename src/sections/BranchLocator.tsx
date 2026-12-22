import { useState } from 'react';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { waLink } from '../siteConfig';

const branches = [
  {
    id: 'apapa',
    name: 'Apapa — Head Office',
    address: '4/5 Coconut, Apapa Expressway, Coconut Bus Stop, Apapa, Lagos, Nigeria',
    focus: 'Sea freight, customs clearing, warehousing and head-office operations.',
    hours: 'Mon – Sat, 8:00 – 18:00 (WAT)',
    position: { top: '62%', left: '50%' },
  },
  {
    id: 'apapa-port',
    name: 'Apapa Port Operations',
    address: 'Apapa Wharf corridor, Lagos Ports Complex, Lagos, Nigeria',
    focus: 'On-the-ground port agency, container handling and terminal clearance.',
    hours: 'Mon – Sat, 7:00 – 19:00 (WAT)',
    position: { top: '58%', left: '47%' },
  },
  {
    id: 'port-harcourt',
    name: 'Port Harcourt',
    address: 'Onne port corridor, Eleme, Rivers State, Nigeria',
    focus: 'Onne port clearance and energy-sector logistics for the South-South.',
    hours: 'Mon – Sat, 8:00 – 17:00 (WAT)',
    position: { top: '74%', left: '58%' },
  },
  {
    id: 'abuja',
    name: 'Abuja',
    address: 'Federal Capital Territory, Abuja, Nigeria',
    focus: 'Airport clearance, inland coordination and northern distribution.',
    hours: 'Mon – Fri, 8:00 – 17:00 (WAT)',
    position: { top: '42%', left: '45%' },
  },
  {
    id: 'kano',
    name: 'Kano',
    address: 'Kano, Kano State, Nigeria',
    focus: 'Northern gateway for agricultural and FMCG cargo movement.',
    hours: 'Mon – Fri, 8:00 – 17:00 (WAT)',
    position: { top: '28%', left: '48%' },
  },
];

export function BranchLocator() {
  const [activeId, setActiveId] = useState('apapa');
  const branch = branches.find((b) => b.id === activeId)!;

  return (
    <section id="branches" className="bg-slate-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Branch Locator"
          title="Find an LMD team near your cargo"
          intro="Click a location to see the team covering it. Every branch is reachable instantly on WhatsApp."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden rounded-2xl bg-deep" style={{ minHeight: '26rem' }}>
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full opacity-20"
              aria-hidden="true"
            >
              <path
                d="M45 8 L58 12 L66 25 L72 40 L68 55 L72 70 L60 82 L48 90 L38 84 L30 72 L26 58 L30 42 L34 25 Z"
                fill="#1e3a5f"
                stroke="#3b6ea5"
                strokeWidth="0.5"
              />
              <path d="M50 55 L54 68 L62 74" stroke="#3b6ea5" strokeWidth="0.4" fill="none" />
            </svg>
            {branches.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setActiveId(b.id)}
                aria-label={b.name}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ top: b.position.top, left: b.position.left }}
              >
                <span
                  className={`block h-4 w-4 rounded-full border-2 transition-all ${
                    activeId === b.id
                      ? 'scale-125 border-accent-400 bg-accent-400 shadow-[0_0_12px_rgba(250,204,21,0.7)]'
                      : 'border-white/60 bg-brand-500 group-hover:scale-110'
                  }`}
                />
              </button>
            ))}
            <div className="absolute bottom-4 left-4 rounded-lg bg-deep-900/80 px-4 py-2 text-xs text-slate-300 backdrop-blur">
              Our locations across Nigeria
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
              {branch.name}
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold text-slate-900">
              {branch.name.split('—')[0].trim()}
            </h3>
            <p className="mt-4 flex gap-3 text-sm leading-relaxed text-slate-600">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              {branch.address}
            </p>
            <p className="mt-3 flex gap-3 text-sm leading-relaxed text-slate-600">
              <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              {branch.focus}
            </p>
            <p className="mt-3 flex gap-3 text-sm text-slate-500">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              {branch.hours}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waLink(
                  `Hello LMD International Logistics (${branch.name}), I would like to make an enquiry.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-500"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat With This Branch
              </a>
              <a
                href="#quote"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-600 hover:text-brand-600"
              >
                <Phone className="h-4 w-4" />
                Request a Quote
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {branches.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setActiveId(b.id)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition md:text-sm ${
                activeId === b.id
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-600 hover:text-brand-600'
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
