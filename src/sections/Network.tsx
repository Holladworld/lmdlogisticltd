import { MapPin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { waLink } from '../siteConfig';

const locations = [
  {
    name: 'Lagos — Head Office',
    description:
      'Coverage of Apapa Port, Tin Can Island, the airports and major trade lanes across West Africa.',
  },
  {
    name: 'Port Harcourt',
    description:
      'Onne port corridor and energy-sector logistics support for the South-South region.',
  },
  {
    name: 'Abuja',
    description:
      'Inland coordination, airport clearance and northern distribution connections.',
  },
  {
    name: 'Global Network',
    description:
      'Trusted partner agents across major gateways in Europe, Asia, the Americas and the Middle East.',
  },
];

const networkImage =
  'https://images.pexels.com/photos/7519262/pexels-photo-7519262.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export function Network() {
  return (
    <section id="network" className="bg-slate-950 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="light"
          eyebrow="Our Network"
          title="Strategic teams and partners connect your cargo to major gateways"
          intro="From the ports and airports of Nigeria to international trade lanes, LMD International Logistics keeps your supply chain moving with dependable, on-the-ground coverage."
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src={networkImage}
              alt="Aerial shot of a busy container port with cranes and colorful cargo containers"
              loading="lazy"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>
          <div className="space-y-6">
            {locations.map((location) => (
              <div
                key={location.name}
                className="flex gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-brand-500"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600/20 text-brand-200">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {location.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {location.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <a
            href={waLink(
              'Hello LMD International Logistics, I would like to discuss a shipment.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Discuss Your Shipment
          </a>
        </div>
      </div>
    </section>
  );
}
