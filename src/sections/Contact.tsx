import { Mail, MapPin, Clock } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { BRAND, WA_DEFAULT, waLink, mailtoLink } from '../siteConfig';

export function Contact() {
  return (
    <section id="contact" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Reach the LMD team directly"
          intro="Whether you prefer a quick WhatsApp message or a detailed email, our team is ready to respond — usually within minutes during business hours."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <a
            href={waLink('Hello LMD International Logistics, I would like to make an enquiry.')}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
              WhatsApp
            </h3>
            <p className="mt-1 text-sm font-medium text-brand-600">{BRAND.phoneDisplay}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Fastest way to reach us. Send a message with your cargo details and get a
              response in minutes.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
              Start a chat
              <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
            </span>
          </a>

          <a
            href={mailtoLink(
              'Quote Request — LMD International Logistics',
              'Hello LMD International Logistics,\n\nI would like to request a quote.\n\nService: \nCargo location: \nDestination: \nCargo details: \nTimeline: '
            )}
            className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Mail className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">Email</h3>
            <p className="mt-1 break-all text-sm font-medium text-brand-600">{BRAND.email}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Prefer email? Send us your shipment details and our team will respond with a
              tailored quote.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
              Send an email
              <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
            </span>
          </a>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <MapPin className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
              Visit Our Office
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{BRAND.address}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
              <Clock className="h-4 w-4 text-brand-600" />
              {BRAND.hours}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
