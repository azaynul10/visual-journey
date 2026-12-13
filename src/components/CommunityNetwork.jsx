import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

/* ── Animated counter hook ── */
function useCounter(target, duration = 1800) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const startTime = performance.now();
    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [started, target, duration]);

  return { count, started, ref };
}

function formatMembers(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}K` : `${n}`;
}

/* ── Highest-signal communities: role pill + member count ── */
const communities = [
  { name: "The AI, ML & Agentic Community - Bangladesh", role: "Admin", count: 21400, url: "https://www.facebook.com/groups/mlaidlnlpbd", platform: "facebook" },
  { name: "BRAC University CSE & CS Student Community", role: "Moderator", count: 22400, url: "https://www.facebook.com/groups/bracucsestudentcommunity", platform: "facebook" },
  { name: "BRACU Hackathon, Project & Higher Study Society", role: "Admin", count: 19000, url: "https://www.facebook.com/groups/bracuhphss", platform: "facebook" },
  { name: "ML, AI, Deep Learning & NLP Community - BD", role: "Admin", count: 15500, url: "https://www.facebook.com/groups/bdaiml", platform: "facebook" },
  { name: "Azure Tech Group Bangladesh", role: "Co-Organizer", count: 2600, url: "https://www.facebook.com/groups/1770787936632620", platform: "facebook" },
  { name: "AWS SBG at BRAC University", role: "Outgoing Lead", count: 1400, url: "https://www.meetup.com/aws-cloud-club-brac-university/", platform: "meetup" },
  { name: "Cloud Native Community Group Dhaka", role: "Co-Organizer", count: 1100, url: "https://www.facebook.com/groups/cloudnativebd", platform: "facebook" },
  { name: "Grafana and Friends Dhaka", role: "Founding Organizer", count: null, url: "https://www.meetup.com/grafana-friends-dhaka/", platform: "meetup" },
];

const platformIconMap = {
  facebook: 'facebook',
  meetup: 'meetup',
  cncf: 'dharmachakra',
  linkedin: 'linkedin',
};

const roleStyles = {
  'Admin': { pill: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30', accent: '#00e5ff' },
  'Moderator': { pill: 'bg-purple-500/10 text-purple-300 border-purple-500/30', accent: '#a855f7' },
  'Co-Organizer': { pill: 'bg-blue-500/10 text-blue-300 border-blue-500/30', accent: '#446CE3' },
  'Outgoing Lead': { pill: 'bg-amber-500/10 text-amber-300 border-amber-500/30', accent: '#f59e0b' },
  'Founding Organizer': { pill: 'bg-orange-500/10 text-orange-300 border-orange-500/30', accent: '#F47A20' },
};

/* ── Single community card with holographic chrome + count-up ── */
function CommunityCard({ group, delay }) {
  const { count, started, ref } = useCounter(group.count || 0, 1600 + delay);
  const accent = roleStyles[group.role]?.accent || '#00e5ff';
  const displayCount = group.count ? formatMembers(count) : null;

  return (
    <li ref={ref}>
      <a
        href={group.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${group.name} — ${group.role}${group.count ? `, ${formatMembers(group.count)} members` : ''}`}
        className="antigravity-card group block h-full"
        style={{ '--accent': accent, '--glow': `${accent}26`, '--delay': `${delay}ms` }}
      >
        <div className="holographic-shimmer" />
        <div className="glow-border" />

        <div className="relative z-10 p-5 h-full flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <Icon
              name={platformIconMap[group.platform] || 'users'}
              className="text-gray-400 group-hover:text-white text-sm shrink-0 transition-colors"
              aria-hidden="true"
            />
            <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${roleStyles[group.role]?.pill || 'bg-white/5 text-gray-300 border-white/10'}`}>
              {group.role}
            </span>
          </div>

          <span className="block text-xs font-medium text-gray-200 group-hover:text-white leading-snug flex-1 transition-colors">
            {group.name}
          </span>

          {displayCount && (
            <div className="holographic-number mt-3" style={{ opacity: started ? 1 : 0, transition: 'opacity 0.4s' }}>
              <span className="number-value text-lg font-bold">{displayCount}</span>
              <span className="text-[10px] text-gray-400 ml-1.5">members</span>
            </div>
          )}
        </div>
      </a>
    </li>
  );
}

/* ── Main Component ── */
export default function CommunityNetwork() {
  return (
    <section id="community-network" className="mt-16 mb-8 relative" aria-labelledby="community-heading">
      <div className="flex items-center gap-4 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-cyan-400/80">
            Community
          </span>
        </div>
        <div className="h-px bg-gradient-to-r from-cyan-500/30 to-transparent flex-1" />
      </div>
      <h2 id="community-heading" className="text-2xl md:text-3xl font-bold mb-8 tracking-tight">
        Tech Communities
        <span className="block text-sm font-normal text-gray-400 mt-2 tracking-normal">
          Groups and chapters I administer, co-organize, or moderate across Bangladesh
        </span>
      </h2>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0 relative z-10">
        {communities.map((group, i) => (
          <CommunityCard key={group.name} group={group} delay={i * 120} />
        ))}
      </ul>

      <div className="mt-6 relative z-10">
        <Link
          to="/community/bangladesh-ai-cloud-native-developer-community"
          className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 px-6 py-3 rounded-xl text-sm font-bold text-cyan-300 hover:bg-cyan-500/20 hover:text-cyan-200 transition-all min-h-[44px]"
        >
          View full community network &amp; event impact
          <Icon name="arrow-right" className="text-xs" aria-hidden="true" />
        </Link>
      </div>

      {/* Ambient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="ambient-orb"
            style={{
              '--orb-x': `${[22, 68, 45][i]}%`,
              '--orb-y': `${[18, 64, 82][i]}%`,
              '--orb-size': `${[140, 220, 170][i]}px`,
              '--orb-hue': [190, 270, 30][i],
              '--orb-delay': `${i * 1.5}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
