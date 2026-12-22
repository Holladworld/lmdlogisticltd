import { Plane, Ship, FileCheck, Truck, Warehouse, Anchor, Home } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { waLink } from '../siteConfig';

const services = [
  {
    icon: Plane,
    title: 'Air Freight',
    description:
      'Time-critical import and export solutions with global reach, reliable capacity and proactive tracking.',
    image:
      'https://images.pexels.com/photos/11146455/pexels-photo-11146455.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    icon: Ship,
    title: 'Sea Freight (FCL / LCL)',
    description:
      'Full and part container loads built around your cargo, schedules and commercial priorities.',
    image:
      'https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    icon: FileCheck,
    title: 'Customs Clearing',
    description:
      'Documentation, duty processing and port clearance handled by experienced Nigerian customs teams.',
    image:
      'https://images.pexels.com/photos/23380998/pexels-photo-23380998.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    icon: Truck,
    title: 'Road Haulage & Last-Mile Delivery',
    description:
      'Dependable road transport and last-mile coordination across Nigeria and West Africa.',
    image:
      'https://images.pexels.com/photos/28264496/pexels-photo-28264496.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    icon: Warehouse,
    title: 'Warehousing & Distribution',
    description:
      'Receiving, storage, packing and dispatch activities designed around your inventory and distribution needs.',
    image:
      'https://images.pexels.com/photos/4483556/pexels-photo-4483556.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    icon: Anchor,
    title: 'Project & Heavy-Lift Logistics',
    description:
      'Specialist planning, heavy transport and coordination for oversized, offshore and energy-sector cargo.',
    image:
      'https://images.pexels.com/photos/10726228/pexels-photo-10726228.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    icon: Home,
    title: 'International Relocation',
    description:
      'Carefully managed corporate and personal relocation services, door to door and across borders.',
    image:
      'https://images.pexels.com/photos/7464731/pexels-photo-7464731.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export function Services() {
  return (
    <section id="services" className="bg-slate-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Choose a service to see how LMD can support your cargo"
          intro="Integrated freight forwarding, customs clearance, transportation, warehousing and project logistics from Lagos, Nigeria — powered by local expertise and a trusted global network."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <a
              key={service.title}
              href={waLink(
                `Hello LMD International Logistics, I would like to enquire about ${service.title}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <service.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                  <WhatsAppIcon className="h-4 w-4" />
                  Enquire on WhatsApp
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
