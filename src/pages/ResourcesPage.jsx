import React from 'react';
import SEOHead from '../components/SEOHead';
import Icon from '../components/Icon';

const resources = [
  {
    name: 'ElevenLabs — AI Voice & Dubbing',
    description:
      'Text-to-speech and video dubbing in 29 languages. I use it for multilingual community content and accessibility experiments. Responsible use only: clone or dub voices you own or have explicit permission to use.',
    link: 'https://try.elevenlabs.io/zayn-dubbing-v2?sid1=resources&sharedid=dubbingv2_resources',
    linkLabel: 'Try ElevenLabs',
    icon: 'volume-up',
    affiliate: true,
  },
  {
    name: 'Linux Foundation Certifications',
    description:
      'Cloud-native courses and certifications (Kubernetes, Prometheus, and more). Use code ZAYNUL for 30% off eligible catalog items, if still valid at checkout.',
    link: 'https://tidd.ly/4sCNu9U',
    linkLabel: 'Browse Certifications',
    icon: 'certificate',
    affiliate: true,
  },
];

export default function ResourcesPage() {
  return (
    <>
      <SEOHead
        title="Resources & Partner Links | Zaynul Abedin Miah"
        description="Tools and learning resources Zaynul Abedin Miah recommends for students and community work, with affiliate disclosure."
        canonicalPath="/resources"
      />
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" aria-hidden="true" />
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-cyan-400/80">
              Resources
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Tools &amp; Partner Links
          </h1>
          <p className="text-gray-400 text-base leading-relaxed">
            A short list of tools I actually use for community work and content.
            Some links below are affiliate links — each one is marked.
          </p>
        </header>

        <div className="flex flex-col gap-4">
          {resources.map((r) => (
            <div key={r.name} className="glass-card p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 shrink-0">
                  <Icon name={r.icon} className="text-cyan-300 text-lg" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-white">{r.name}</h2>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed mb-4">{r.description}</p>
              <a
                href={r.link}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors min-h-[44px]"
                aria-label={`${r.linkLabel} (affiliate link)`}
              >
                {r.linkLabel} <Icon name="arrow-right" className="text-xs" aria-hidden="true" />
              </a>
              {r.affiliate && (
                <p className="text-xs text-gray-500 italic mt-2">
                  Affiliate link. I may earn a commission if you sign up or buy through it.
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
