import { useState } from 'react';
import { Mail } from 'lucide-react';
import { waLink, mailtoLink } from '../siteConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

const serviceOptions = [
  'Air Freight',
  'Sea Freight (FCL / LCL)',
  'Customs Clearing',
  'Road Haulage & Last-Mile Delivery',
  'Warehousing & Distribution',
  'Project & Heavy-Lift Logistics',
  'International Relocation',
];

const inputClasses =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100';

const labelClasses = 'mb-2 block text-sm font-medium text-slate-700';

export function QuoteForm() {
  const [service, setService] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [cargo, setCargo] = useState('');
  const [timeline, setTimeline] = useState('');
  const [name, setName] = useState('');
  const [touched, setTouched] = useState(false);

  const incomplete =
    touched && (!service || !origin.trim() || !destination.trim() || !cargo.trim());

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
    if (!service || !origin.trim() || !destination.trim() || !cargo.trim()) return;

    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value === 'email' ? 'email' : 'whatsapp';

    const lines = [
      'Hello LMD International Logistics, I would like to request a quote.',
      '',
      `Service: ${service}`,
      `Cargo location: ${origin.trim()}`,
      `Destination: ${destination.trim()}`,
      `Cargo details: ${cargo.trim()}`,
    ];
    if (timeline.trim()) lines.push(`Timeline: ${timeline.trim()}`);
    if (name.trim()) lines.push(`My name: ${name.trim()}`);

    if (channel === 'email') {
      window.location.href = mailtoLink('Quote Request — LMD International Logistics', lines.join('\n'));
      return;
    }
    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <p className="font-display text-lg font-semibold text-slate-900">Request a quote</p>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Fill this in and it opens straight into a chat or email with our team — no account
        needed.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="service" className={labelClasses}>
            Service required *
          </label>
          <select
            id="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            onBlur={() => setTouched(true)}
            className={inputClasses}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="origin" className={labelClasses}>
              Where is the cargo? *
            </label>
            <input
              id="origin"
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder="e.g. Lagos, Nigeria"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="destination" className={labelClasses}>
              Where is it going? *
            </label>
            <input
              id="destination"
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder="e.g. London, UK"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="cargo" className={labelClasses}>
            Cargo type, weight or volume *
          </label>
          <textarea
            id="cargo"
            rows={3}
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="e.g. 2 pallets of machine parts, approx. 400 kg"
            className={inputClasses}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="timeline" className={labelClasses}>
              When should it arrive?
            </label>
            <input
              id="timeline"
              type="text"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              placeholder="e.g. Within 3 weeks"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="name" className={labelClasses}>
              Your name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Optional"
              className={inputClasses}
            />
          </div>
        </div>

        {incomplete && (
          <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            Please complete the required fields so we can quote you accurately.
          </p>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="submit"
            value="whatsapp"
            className="flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Send on WhatsApp
          </button>
          <button
            type="submit"
            value="email"
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-brand-600 hover:text-brand-600"
          >
            <Mail className="h-5 w-5" />
            Send by Email
          </button>
        </div>
        <p className="text-center text-xs text-slate-500">
          Opens WhatsApp or your email app with your details pre-filled. Nothing is sent
          until you press send.
        </p>
      </form>
    </div>
  );
}
