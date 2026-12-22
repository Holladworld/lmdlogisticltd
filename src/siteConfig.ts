export const WHATSAPP_NUMBER = '2347061049014';

export const BRAND = {
  name: 'LMD International Logistics Limited',
  shortName: 'LMD International Logistics',
  tagline: 'Freight Forwarding & Customs Clearing — Lagos, Nigeria',
  phoneDisplay: '+234 706 104 9014',
  email: 'lmdinternatiinalogistics@gmail.com',
  address: '4/5 Coconut, Apapa Expressway, Coconut Bus Stop, Apapa, Lagos, Nigeria',
  hours: 'Mon – Sat, 8:00 – 18:00 (WAT)',
};

export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject: string, body?: string): string {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${BRAND.email}?${query.join('&')}`;
}

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/lmddvendor/',
  tiktok: 'https://www.tiktok.com/@lmddvendor',
};

export const WA_DEFAULT = waLink(
  'Hello LMD International Logistics, welcome. I would like help with my shipment today.'
);
