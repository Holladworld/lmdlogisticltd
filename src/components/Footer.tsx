import { Instagram, Mail, MapPin, Music2, Phone } from 'lucide-react';
import { BRAND, SOCIAL_LINKS, WA_DEFAULT, waLink, mailtoLink } from '../siteConfig';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';

const serviceLinks = [
  'Air Freight',
  'Sea Freight (FCL / LCL)',
  'Customs Clearing',
  'Road Haulage & Last-Mile Delivery',
  'Warehousing & Distribution',
  'Project & Heavy-Lift Logistics',
  'International Relocation',
];

const companyLinks = [
  { href: '#why-us', label: 'Why Us' },
  { href: '#network', label: 'Our Network' },
  { href: '#faq', label: 'FAQ' },
  { href: '#quote', label: 'Get a Quote' },
];

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="[&_span]:text-white">
              <Logo />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Freight forwarding and customs clearing from Lagos, Nigeria — connecting your
              cargo to major gateways and international trade lanes.
            </p>
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat With Us
            </a>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LMD International Logistics on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition hover:border-accent-400 hover:text-accent-400"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LMD International Logistics on TikTok"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition hover:border-accent-400 hover:text-accent-400"
              >
                <Music2 className="h-4 w-4" />
              </a>
              <span className="text-xs text-slate-500">@lmddvendor</span>
            </div>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </p>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <a
                    href={waLink(
                      `Hello LMD International Logistics, I would like to enquire about ${label}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </p>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Head Office
            </p>
            <p className="mt-5 flex gap-3 text-sm leading-relaxed text-slate-400">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              {BRAND.address}
            </p>
            <a
              href={waLink('Hello LMD International Logistics, I have a question.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-3 text-sm text-slate-400 transition hover:text-white"
            >
              <Phone className="h-4 w-4 shrink-0 text-brand-500" />
              {BRAND.phoneDisplay}
            </a>
            <a
              href={mailtoLink('Enquiry — LMD International Logistics')}
              className="mt-3 flex items-center gap-3 break-all text-sm text-slate-400 transition hover:text-white"
            >
              <Mail className="h-4 w-4 shrink-0 text-brand-500" />
              {BRAND.email}
            </a>
            <p className="mt-3 text-sm text-slate-400">{BRAND.hours}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} LMD International Logistics Limited. All rights
            reserved.
          </p>
          <p className="text-xs text-slate-500">Freight Forwarding · Customs Clearing · Apapa, Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
