import { Flame, Gauge, Search, Wrench, type LucideIcon } from 'lucide-react';

export const brand = {
  name: 'JJ Plumbing',
  line: 'Reliable. Honest. Quality.',
  phone: '(555) 557-5862',
  phoneHref: 'tel:5555575862',
  email: 'service@jjplumbing.com',
  license: 'Lic #893240',
  logo: '/assets/JJPLB.jpg',
};

export const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Coverage', href: '#coverage' },
];

export type Service = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: 'Emergency Plumbing',
    text: 'Burst pipes, active leaks, shut-off failures, and urgent repairs handled by a live dispatch desk.',
    icon: Flame,
  },
  {
    title: 'Drain & Sewer',
    text: 'Camera inspection, root removal, hydro-jetting, and clean drain restoration without guesswork.',
    icon: Search,
  },
  {
    title: 'Water Heaters',
    text: 'Tank and tankless repair, replacement, flushing, and code-compliant installation.',
    icon: Gauge,
  },
  {
    title: 'Fixture & Pipework',
    text: 'Premium fixture installs, valve replacement, copper, PEX, and tidy finish work.',
    icon: Wrench,
  },
];

export const processSteps = [
  ['01', 'Triage', 'A dispatcher confirms the issue, risk level, and arrival window.'],
  ['02', 'Diagnose', 'Your technician tests the system and shows the problem before quoting.'],
  ['03', 'Repair', 'Approved work is completed cleanly with warrantied parts and labor.'],
] as const;

export const reviews = [
  {
    name: 'Sarah M.',
    area: 'Northside',
    quote: 'The cleanest trade crew I have ever hired. Clear price, fast repair, zero mess.',
  },
  {
    name: 'David T.',
    area: 'West End',
    quote: 'They found the sewer blockage with a camera and fixed only what needed fixing.',
  },
  {
    name: 'Elena R.',
    area: 'Downtown',
    quote: 'Our tankless install looks beautiful. Quiet, polished, and completely professional.',
  },
];

export const faqs = [
  ['Do you give a price before work starts?', 'Yes. We diagnose first, then give a clear flat-rate option before touching the repair.'],
  ['Are emergency appointments really available?', 'Yes. Active leaks and no-water situations go through priority dispatch.'],
  ['Do repairs include a warranty?', 'Most repairs include at least a 1-year parts and labor warranty. Installations may include longer coverage.'],
  ['Will the technician clean up?', 'Yes. Floor protection, boot covers, and job-site cleanup are part of the service standard.'],
] as const;
