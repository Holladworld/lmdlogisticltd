import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { waLink } from '../siteConfig';

const faqs = [
  {
    question: 'What services does LMD International Logistics offer?',
    answer:
      'LMD International Logistics offers air freight, sea freight (FCL and LCL), road haulage and last-mile delivery, warehousing and distribution, project and heavy-lift logistics, and international relocation. Customs clearance and documentation support are coordinated alongside these services.',
  },
  {
    question: 'Where is LMD International Logistics located?',
    answer:
      'Our head office is in Lagos, Nigeria, with operations covering Apapa Port, the Lagos airports and major trade lanes across West Africa, plus trusted partner agents worldwide.',
  },
  {
    question: 'Do you handle customs clearance and documentation?',
    answer:
      'Yes. Experienced teams guide documentation, customs processes and regulatory requirements, and coordinate customs and last-mile delivery as part of air, sea and road freight.',
  },
  {
    question: 'Can you handle oversized or heavy-lift cargo?',
    answer:
      'Yes. LMD plans and coordinates out-of-gauge and heavy-lift cargo, route surveys and lift planning, port and vessel coordination, and site delivery for industrial, marine and energy projects.',
  },
  {
    question: 'Which industries do you serve?',
    answer:
      'We support oil and gas, manufacturing, FMCG, agriculture, healthcare, automotive, power and infrastructure, retail and ecommerce, telecommunications, and aviation.',
  },
  {
    question: 'How do I get a quote?',
    answer:
      'Use the quote form on this page or message us directly on WhatsApp. Tell the team where your cargo is, where it needs to go, the cargo type, weight or volume and the date it must arrive.',
  },
  {
    question: 'How fast will I get a response?',
    answer:
      'Very fast. Every enquiry goes straight to our WhatsApp, so a member of the team typically replies within minutes during business hours.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Quick answers about LMD's services and how to get a quote"
          intro="Everything you need to know about working with LMD International Logistics. Can't find your question? Message us on WhatsApp."
        />

        <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-slate-50"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-slate-900 md:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-brand-600 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-slate-600 md:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-slate-600">
          Still have questions?{' '}
          <a
            href={waLink('Hello LMD International Logistics, I have a question.')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-600 underline-offset-4 transition hover:underline"
          >
            Ask us on WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
