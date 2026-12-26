import React from 'react';
import { Users, Award, Cloud, Monitor } from 'lucide-react';

const roles = [
  {
    id: 'notion',
    organization: 'Notion',
    title: 'Notion Campus Leader',
    year: '2026–2027',
    link: 'https://www.notion.so/',
    logo: '/logos/notion.webp',
    logoAlt: 'Notion Logo',
    logoBg: 'bg-[#191919]'
  },
  {
    id: 'aaif',
    organization: 'Agentic AI Foundation (Linux Foundation)',
    title: 'AAIF Ambassador',
    year: '2026–Present',
    link: 'https://aaif.io/ambassadors',
    logo: '/logos/aaif.svg',
    logoAlt: 'AAIF Logo',
    logoScale: 'scale-150'
  },
  {
    id: 'cognition',
    organization: 'Cognition',
    title: 'Devin Ambassador',
    year: '2026–Present',
    link: 'https://cognition.ai',
    logo: '/logos/cognition.svg',
    logoAlt: 'Cognition Logo',
    logoScale: 'scale-125'
  },
  {
    id: 'cncf',
    organization: 'Cloud Native Computing Foundation',
    title: 'CNCF Ambassador',
    year: 'Present',
    link: 'https://www.cncf.io/',
    logo: '/logos/cncf.svg',
    logoAlt: 'CNCF Logo',
    logoScale: 'scale-125'
  },
  {
    id: 'pytorch',
    organization: 'Linux Foundation',
    title: 'PyTorch Foundation Ambassador',
    year: 'Present',
    link: 'https://pytorch.org/',
    logo: '/logos/pytorch.svg',
    logoAlt: 'PyTorch Logo',
    logoScale: 'scale-125'
  },
  {
    id: 'aws',
    organization: 'Amazon Web Services',
    title: 'AWS Community Builder (ML)',
    year: 'Present',
    link: 'https://aws.amazon.com/developer/community/community-builders/',
    logo: '/logos/aws.svg',
    logoAlt: 'AWS Logo'
  },
  {
    id: 'elevenlabs',
    organization: 'ElevenLabs',
    title: 'ElevenLabs Ambassador',
    year: 'Present',
    link: 'https://elevenlabs.io/',
    logo: '/logos/elevenlabs.svg',
    logoAlt: 'ElevenLabs Logo',
    logoScale: 'scale-125'
  },
  {
    id: 'grafana',
    organization: 'Grafana and Friends Dhaka',
    title: 'Founding Organizer',
    year: '2026–Present',
    link: 'https://www.meetup.com/grafana-friends-dhaka/',
    logo: '/logos/grafana.svg',
    logoAlt: 'Grafana Logo',
    logoBg: 'bg-[#191919]'
  }
];

const pastRoles = [
  {
    id: 'google-ai',
    organization: 'Google AI',
    title: 'Community Co-Organizer',
    icon: <Users className="w-6 h-6 text-[#4285F4]" aria-hidden="true" />,
    link: 'https://www.facebook.com/groups/178663161076600'
  },
  {
    id: 'azure',
    organization: 'Azure Tech Group BD',
    title: 'Co-Organizer',
    icon: <Cloud className="w-6 h-6 text-[#0078D4]" aria-hidden="true" />,
    link: 'https://www.facebook.com/groups/1770787936632620'
  },
  {
    id: 'aws-sbg',
    organization: 'AWS SBG',
    title: 'Outgoing Group Leader',
    icon: <Monitor className="w-6 h-6 text-[#FF9900]" aria-hidden="true" />,
    link: 'https://www.credly.com/badges/ec2c7d7c-394a-4122-881c-4a160d538b2e'
  },
  {
    id: 'mlsa',
    organization: 'Microsoft Student Ambassadors',
    title: 'Former Gold Milestone',
    icon: <Award className="w-6 h-6 text-[#737373]" aria-hidden="true" />,
    link: 'https://techcommunity.microsoft.com/blog/studentdeveloperblog/december%E2%80%93february-ambassadors-ai-projects-demo-day-showcasing-the-power-of-ai/4413462'
  }
];

export default function AmbassadorshipsSection() {
  return (
    <section className="mt-16 mb-8 relative scroll-mt-24" aria-labelledby="ambassadorships-heading">
      <div className="flex items-center gap-4 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-blue-400/80">
            Community Programs
          </span>
        </div>
        <div className="h-px bg-gradient-to-r from-blue-500/30 to-transparent flex-1" />
      </div>
      <h2
        id="ambassadorships-heading"
        className="text-2xl md:text-3xl font-bold mb-8 tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:rounded"
        tabIndex="-1"
      >
        Ambassadorships & Community Roles
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8 items-stretch">
        {roles.map((role) => (
          <a
            key={role.id}
            href={role.link}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-4 flex flex-col group transition-transform duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-2xl"
            aria-label={`${role.title} at ${role.organization}`}
          >
            <div className={`h-10 w-10 mb-3 rounded-lg ${role.logoBg || 'bg-white/90'} p-1.5 flex items-center justify-center shadow-inner border border-white/20 shrink-0`}>
              <img
                src={role.logo}
                alt={role.logoAlt}
                width={32}
                height={32}
                loading="lazy"
                className={`w-full h-full object-contain ${role.logoScale || ''}`}
              />
            </div>
            <h3 className="font-semibold text-sm text-white leading-snug">
              {role.title}
            </h3>
            <p className="text-xs text-gray-400 mt-0.5 leading-snug">{role.organization}</p>
            <p className="text-[10px] text-gray-500 font-mono tracking-wider mt-2">
              {role.year}
            </p>
          </a>
        ))}
      </div>

      <p className="text-[10px] text-gray-500 italic mb-8">
        Ambassador and organizer roles are volunteer community roles, not employment.
        Grafana and Friends is a community program and not an official Grafana Labs page.
      </p>

      <div className="border-t border-white/10 pt-6 mb-8">
        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-4">
          Community Impact
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0 m-0">
          {[
            {
              text: 'Only AAIF Ambassador from Bangladesh in the first global cohort — 138 selected from 1,000+ applicants across 41 countries.',
              link: 'https://aaif.io/ambassadors',
            },
            {
              text: 'Cloud Native Days Bangladesh 2026 covered by New Age national press.',
              link: 'https://epaper.newagebd.net/25-01-2026/16',
            },
            {
              text: 'Featured 5× in the Google Developer Experts AI Community Highlights (Medium) and in the PyTorch Foundation blog (Nov 2026).',
              link: 'https://pytorch.org/blog/pytorch-ambassador-community-highlights-november-2026/',
            },
            {
              text: '26 commits merged through 11 pull requests to Kubernetes Bengali localization as a CNCF Ambassador.',
              link: 'https://github.com/kubernetes/website/pulls?q=is%3Apr+is%3Amerged+author%3Aazaynul10',
            },
          ].map((item, i) => (
            <li key={i}>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-sm text-gray-300 hover:text-white transition-colors min-h-[44px] leading-relaxed"
              >
                <span className="text-cyan-400 mt-1 shrink-0" aria-hidden="true">•</span>
                <span>{item.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {pastRoles.map((role) => (
          <div key={role.id} className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex items-center gap-4 transition-colors hover:bg-white/[0.04] group relative h-full">
            <div className="h-10 w-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
              {role.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm text-gray-200 truncate">
                {role.title}
              </h3>
              <a
                href={role.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gray-400 hover:text-gray-300 transition-colors block truncate mt-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
              >
                {role.organization}
                <span className="absolute inset-0 rounded-xl" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
