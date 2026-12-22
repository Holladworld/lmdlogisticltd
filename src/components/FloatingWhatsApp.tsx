import { useState } from 'react';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { WA_DEFAULT } from '../siteConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <div
        className={`w-[min(20rem,calc(100vw-2.5rem))] origin-bottom-right rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl transition-all duration-200 ${
          open
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-3 scale-95 opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#25D366] text-white">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <p className="font-display text-sm font-bold text-slate-900">Chat with LMD</p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Welcome to LMD International Logistics. How may we help with your shipment
              today?
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close WhatsApp chat widget"
            className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <a
          href={WA_DEFAULT}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1ebe5d]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Start a WhatsApp chat
        </a>
        <a
          href="#quote"
          onClick={() => setOpen(false)}
          className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
        >
          Request a quote
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close WhatsApp chat widget' : 'Open WhatsApp chat widget'}
        aria-expanded={open}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5d]"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-accent-400" />
        )}
      </button>
    </div>
  );
}
