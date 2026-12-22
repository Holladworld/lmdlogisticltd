import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { waLink } from '../siteConfig';

const tabs = [
  {
    id: 'air-freight',
    label: 'Air Freight',
    title: 'Air freight for time-critical cargo.',
    description:
      'LMD coordinates urgent imports and exports through major global gateways, managing the movement from booking and documentation through customs and final delivery.',
    points: [
      'Express and standard airfreight worldwide',
      'Consolidation and charter options',
      'Documentation and customs coordination',
      'Door-to-door tracking and delivery',
    ],
    image:
      'https://images.pexels.com/photos/11146455/pexels-photo-11146455.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'sea-freight',
    label: 'Sea Freight',
    title: 'Sea freight built around your cargo.',
    description:
      'Whether you are moving a full container, a smaller consignment or specialist cargo, LMD coordinates each stage from carrier booking to destination delivery.',
    points: [
      'FCL and LCL on major trade lanes',
      'Reefer and out-of-gauge equipment',
      'Port agency and container handling',
      'Marine insurance arrangement',
    ],
    image:
      'https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'customs-clearing',
    label: 'Customs Clearing',
    title: 'Clearing that keeps you compliant.',
    description:
      'Our licensed teams manage documentation, duty processing and regulatory requirements, so your cargo clears the port without delays or surprises.',
    points: [
      'Import and export documentation',
      'Duty assessment and payment processing',
      'Port and terminal clearance',
      'Regulatory compliance advisory',
    ],
    image:
      'https://images.pexels.com/photos/23380998/pexels-photo-23380998.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'haulage',
    label: 'Haulage',
    title: 'Haulage that delivers on schedule.',
    description:
      'Our team plans dependable road movements across Nigeria and West Africa, matching the vehicle, route and delivery schedule to each shipment.',
    points: [
      'Flatbed, box truck and tanker fleet access',
      'Route planning and escort coordination',
      'Cross-border movement to West Africa',
      'Last-mile delivery to site or warehouse',
    ],
    image:
      'https://images.pexels.com/photos/28264496/pexels-photo-28264496.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'warehousing',
    label: 'Warehousing',
    title: 'Warehousing that keeps inventory moving.',
    description:
      'LMD supports the flow of goods through receiving, storage, packing and dispatch activities designed around your inventory and distribution needs.',
    points: [
      'Receiving, storage and dispatch coordination',
      'Inventory control and reporting',
      'Packing, repacking, labelling and palletisation',
      'Distribution to customer and operating locations',
    ],
    image:
      'https://images.pexels.com/photos/4483556/pexels-photo-4483556.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'project-cargo',
    label: 'Project & Heavy-Lift',
    title: 'Specialist handling for demanding projects.',
    description:
      'From oversized industrial equipment to offshore and energy projects, LMD brings together specialist planning, heavy transport and marine coordination.',
    points: [
      'Route surveys and lift planning',
      'Heavy transport and crane coordination',
      'Port, vessel and offshore coordination',
      'Site delivery for industrial and energy projects',
    ],
    image:
      'https://images.pexels.com/photos/10726228/pexels-photo-10726228.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    id: 'relocation',
    label: 'International Moving',
    title: 'Moving services across borders.',
    description:
      'LMD manages corporate and personal relocations with careful planning, professional packing and coordinated delivery across borders.',
    points: [
      'Pre-move survey and planning',
      'Professional packing and crating',
      'Customs and freight coordination',
      'Door-to-door delivery and unpacking',
    ],
    image:
      'https://images.pexels.com/photos/7464731/pexels-photo-7464731.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export function ServiceDetails() {
  const [active, setActive] = useState('warehousing');
  const current = tabs.find((t) => t.id === active)!;

  return (
    <section id="service-details" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
            Service Details
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
            Explore our freight and logistics services.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            Choose a service to see how LMD can support your cargo from planning to final
            delivery.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
                active === tab.id
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-600 hover:text-brand-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl shadow-md">
            <img
              key={current.id}
              src={current.image}
              alt={current.title}
              loading="lazy"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
              {current.label}
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 md:text-3xl">
              {current.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {current.description}
            </p>
            <ul className="mt-6 space-y-3">
              {current.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                    <Check className="h-3 w-3" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <a
              href={waLink(
                `Hello LMD International Logistics, I would like to request a ${current.label} quote.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-500"
            >
              Request a {current.label} quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
