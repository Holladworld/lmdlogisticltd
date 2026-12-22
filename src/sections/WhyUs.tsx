import { Award, Clock, Globe2, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const differentiators = [
  {
    icon: Clock,
    title: 'Responsiveness',
    description:
      'Dedicated account management, clear ownership and fast escalation from quote to delivery — with replies in minutes on WhatsApp.',
  },
  {
    icon: Award,
    title: 'Expertise',
    description:
      'Experienced teams guide documentation, customs processes and regulatory requirements from start to finish.',
  },
  {
    icon: Globe2,
    title: 'Visibility',
    description:
      'Structured reporting, responsive updates and useful insights keep every stakeholder aligned at every stage.',
  },
  {
    icon: ShieldCheck,
    title: 'Flexibility',
    description:
      'Flexible multimodal plans designed around your cargo, timing, risk and commercial objectives.',
  },
];

const stats = [
  { value: '10+', label: 'years simplifying complex logistics in one of Africa’s most dynamic markets' },
  { value: '6+', label: 'core services across air, sea, road, customs and warehousing' },
  { value: '24/7', label: 'WhatsApp access to a team that answers fast' },
  { value: '100%', label: 'commitment to compliance, quality and responsible trade' },
];

const principles = [
  {
    title: 'Ethics & Compliance',
    description:
      'A zero-tolerance approach to bribery and corruption, and a firm commitment to fair competition and fair dealing.',
  },
  {
    title: 'Corporate Responsibility',
    description:
      'Our commitments to our employees, the environment and the communities we serve guide every movement we manage.',
  },
  {
    title: 'Health, Safety & Quality',
    description:
      'Safe workplaces, trained teams and careful planning to protect our people, partners and everyone around our operations.',
  },
];

const commitmentImage =
  'https://images.pexels.com/photos/22663779/pexels-photo-22663779.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export function WhyUs() {
  return (
    <section id="why-us" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why LMD"
          title="Local expertise. Global reach. One chat away."
          intro="Specialist knowledge helps us anticipate constraints, protect timelines and keep your operation moving — from the ports of Lagos to destinations worldwide."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-md"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.value} className="text-center">
                <p className="font-display text-4xl font-bold text-brand-600">{stat.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl shadow-md">
            <img
              src={commitmentImage}
              alt="Aerial view of vibrant cargo containers arranged in a pattern"
              loading="lazy"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Commitments"
              title="Compliance, quality and responsible global trade"
              intro="Integrity, fair competition and responsibility to our people, communities and environment guide every movement we manage."
            />
            <div className="mt-8 space-y-6">
              {principles.map((principle) => (
                <div key={principle.title} className="border-l-4 border-brand-600 pl-5">
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {principle.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
