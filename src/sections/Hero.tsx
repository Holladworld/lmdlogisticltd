import { useState } from 'react';
import { ArrowRight, MapPin, PackageSearch } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { WA_DEFAULT, mailtoLink, waLink } from '../siteConfig';

const heroImage =
  'https://images.pexels.com/photos/24702865/pexels-photo-24702865.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export function Hero() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingError, setTrackingError] = useState(false);

  function handleTrackingSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const reference = trackingNumber.trim();
    if (!reference) {
      setTrackingError(true);
      return;
    }
    setTrackingError(false);
    window.open(
      waLink(`Hello LMD International Logistics, please help me track shipment ${reference}.`),
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden text-white"
      style={{
        background:
          'radial-gradient(circle at 77% 34%, rgba(34,197,94,0.14) 0, transparent 30%), linear-gradient(115deg, #071a2f 0%, #0b2848 58%, #0d3358 100%)',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-display text-lg font-semibold text-accent-400">
              Supporting African Commerce Worldwide
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.12] tracking-tight md:text-5xl lg:text-[3.5rem]">
              Freight forwarding that moves business forward.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Integrated buying, freight forwarding, customs clearing, transportation,
              warehousing and project logistics from Lagos, Nigeria, powered by local
              expertise and a trusted global network.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
              {['Buying', 'Forwarding', 'Clearing'].map((service, index) => (
                <span key={service} className="flex items-center gap-2">
                  <span className="rounded-full border border-accent-400/50 bg-accent-400/10 px-3 py-1.5 text-accent-300">
                    {service}
                  </span>
                  {index < 2 && <span className="text-slate-500">·</span>}
                </span>
              ))}
            </div>

            <div className="mt-7 max-w-xl rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-400 text-deep">
                  <PackageSearch className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-white">Track a shipment</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    Enter your reference and send it to our team for a status update on WhatsApp.
                  </p>
                </div>
              </div>
              <form onSubmit={handleTrackingSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
                <label htmlFor="hero-tracking-number" className="sr-only">
                  Shipment tracking number
                </label>
                <input
                  id="hero-tracking-number"
                  type="text"
                  value={trackingNumber}
                  onChange={(event) => {
                    setTrackingNumber(event.target.value);
                    setTrackingError(false);
                  }}
                  placeholder="Enter tracking number"
                  className="min-w-0 flex-1 rounded-lg border border-white/20 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/40"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-500"
                >
                  Track on WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
              {trackingError && (
                <p className="mt-2 text-xs font-medium text-accent-300">
                  Enter your shipment reference to continue.
                </p>
              )}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#quote"
                className="inline-flex items-center gap-2.5 rounded-lg bg-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-brand-500"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition hover:border-accent-400 hover:text-accent-400"
              >
                Explore our solutions
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent-400" />
                Licensed customs clearing
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent-400" />
                Response within minutes
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent-400" />
                Apapa, Lagos — globally connected
              </span>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
              <img
                src={heroImage}
                alt="Large container ship docked at a busy port with cranes"
                className="h-[28rem] w-full object-cover"
                loading="eager"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, transparent 55%, #071a2fa6 100%)',
                }}
              />
            </div>
            <div className="absolute -bottom-7 left-8 flex items-center gap-4 rounded-xl bg-white p-4 pr-6 shadow-xl">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-600 text-white">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">Speak to our team today</p>
                <div className="mt-0.5 flex items-center gap-3 text-xs">
                  <a
                    href={WA_DEFAULT}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand-600 hover:underline"
                  >
                    WhatsApp
                  </a>
                  <span className="text-slate-300">|</span>
                  <a
                    href={mailtoLink('Enquiry — LMD International Logistics')}
                    className="font-semibold text-slate-600 hover:text-brand-600"
                  >
                    Email us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
