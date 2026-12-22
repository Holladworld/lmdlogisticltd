import type { ReactNode } from 'react';

type EyebrowTone = 'green' | 'light';

const tones: Record<EyebrowTone, string> = {
  green: 'text-brand-600',
  light: 'text-brand-200',
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'green',
  align = 'center',
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: EyebrowTone;
  align?: 'center' | 'left';
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${tones[tone]} mb-4`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl font-semibold leading-tight md:text-4xl ${
          tone === 'light' ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 text-base leading-relaxed ${
            tone === 'light' ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
