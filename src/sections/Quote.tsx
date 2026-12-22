import { Mail } from 'lucide-react';
import { QuoteForm } from '../components/QuoteForm';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { WA_DEFAULT, mailtoLink } from '../siteConfig';

export function Quote() {
  return (
    <section id="quote" className="bg-slate-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
              Get a Quote
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-slate-900 md:text-4xl">
              Tell us where your cargo is, where it needs to go and when it needs to arrive.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Our team will shape the right solution. Every request opens directly in your
              preferred channel — WhatsApp or email — quick, personal and without the
              back-and-forth of waiting for a reply.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-brand-100 bg-brand-50 p-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <WhatsAppIcon className="h-5 w-5 text-brand-600" />
                  Prefer to chat?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Skip the form and message us directly on WhatsApp.
                </p>
                <a
                  href={WA_DEFAULT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Open Chat
                </a>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Mail className="h-5 w-5 text-brand-600" />
                  Prefer email?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Send your shipment details and get a tailored quote.
                </p>
                <a
                  href={mailtoLink(
                    'Quote Request — LMD International Logistics',
                    'Hello LMD International Logistics,\n\nI would like to request a quote.\n\nService: \nCargo location: \nDestination: \nCargo details: \nTimeline: '
                  )}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-brand-600 px-5 py-2.5 text-sm font-semibold text-brand-600 transition hover:bg-brand-600 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                  Email Us
                </a>
              </div>
            </div>
          </div>

          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
