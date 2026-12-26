import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';

const events = [
  {
    id: 'reinvent-watch-build-dhaka-2026',
    title: 're:Invent 2026 Watch & Build Party Dhaka',
    hosts: 'DevChangeMakers · AWS User Group Bangladesh · Graaho Technologies',
    date: '2026-12-05',
    displayDate: '5 December 2026',
    venue: 'Best Western Plus Maple Leaf, Dhaka',
    role: 'Lead on-site organizer · event operations',
    image: '/images/community/reinvent-watch-build-dhaka-2026.webp',
    width: 1280,
    height: 960,
    alt: 'Zaynul Abedin Miah preparing attendee swag at the registration desk of the re:Invent 2026 Watch & Build Party Dhaka, beside an IBM event banner.',
    description: 'A community watch-and-build session on the AWS re:Invent 2026 launches. Shahriyar Al Mustakim Mitul shared a first-hand overview from Las Vegas, Md Musfikur Rahman Sifar walked through the new features, Khaja Sabik Ahmed ran a live Amazon Bedrock AgentCore demo, and Muhammad Sumon Molla Selim spoke about engaging with the tech community.',
    note: 'With Mitul at AWS re:Invent in Las Vegas, I led the on-site management and event operations, coordinating the programme and the speakers. I did not give a talk.',
    resources: [
      ['Event page', 'https://luma.com/cfv4ldt6'],
      ['Speaker recap (AWS Builder Center)', 'https://builder.aws.com/content/3N6708pOpj8dF336WvWVsu3DNPg'],
    ],
  },
  {
    id: 'builder-day-cozy-bean-2026',
    title: 'Open agents, startups and a one-hour hackathon',
    hosts: 'DevChangeMakers · SpaceXSI for Dhaka · AAIF Community Dhaka',
    date: '2026-11-27',
    displayDate: '27 November 2026',
    venue: 'The Cozy Bean, Dhanmondi, Dhaka',
    role: 'Co-organizer · event operations · hackathon mentor',
    image: '/images/community/builder-day-cozy-bean-2026.webp',
    width: 1200,
    height: 900,
    alt: 'Attendees at The Cozy Bean watching a virtual session on the café screen while a host speaks into a microphone.',
    description: 'The day opened with AAIF Community Dhaka: Open Agent Stack, showing how MCP, AGENTS.md, Agent Skills and goose fit together. It continued with a Stripe Atlas session on turning projects into companies, a virtual career session with Al-Ekram Elahee, a Bangladeshi engineer at SpaceX AI, and the Grok Bot Hackathon Dhaka, presented by SpaceXSI for Dhaka, where participants had one hour to build and present with AI bots. 94 people attended, according to the Luma page.',
    note: 'Co-organized with Shahriyar Al Mustakim Mitul, Mahinoor Rahman and the DevChangeMakers team. During the hackathon I mentored participants one-to-one: listening to their project ideas, suggesting how to implement them and checking their AI-generated code with them. Hacktoberfest prizes from Major League Hacking were also handed to OctoberFest participants.',
    resources: [
      ['SpaceXSI Dhaka on Luma', 'https://luma.com/spacexai-dhaka'],
      ['DevChangeMakers', 'https://devchangemakers.org/'],
    ],
  },
];

export default function OrganizedEvents() {
  return (
    <section className="mb-12 motion-safe:animate-fade-in-up" aria-labelledby="organized-events-heading">
      <SectionHeading id="organized-events-heading" bar="bg-[#22c55e]">Events I Helped Organize</SectionHeading>
      <p className="text-sm text-gray-400 mb-6">
        Behind-the-scenes community and event operations work. Sessions I presented myself are on the{' '}
        <Link to="/speaking/ai-cloud-native-workshops" className="text-cyan-300 hover:text-white underline underline-offset-2">Speaking page</Link>.
      </p>
      <div className="space-y-6">
        {events.map((event) => (
          <article
            id={event.id}
            key={event.id}
            className="rounded-2xl border border-white/10 bg-[#0f0f23]/60 overflow-hidden scroll-mt-20"
          >
            <div className="grid md:grid-cols-[0.85fr_1.15fr]">
              <figure className="m-0 bg-black/20">
                <img
                  src={event.image}
                  alt={event.alt}
                  width={event.width}
                  height={event.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto aspect-[4/3] object-cover"
                />
                <figcaption className="px-5 py-3 text-xs leading-relaxed text-gray-400">
                  {event.venue} · <time dateTime={event.date}>{event.displayDate}</time>
                </figcaption>
              </figure>
              <div className="p-5 sm:p-6">
                <p className="text-xs font-medium text-cyan-300 mb-2">{event.hosts}</p>
                <h3 className="text-xl font-bold text-white leading-snug mb-2">{event.title}</h3>
                <p className="text-xs text-gray-400 mb-4">{event.role}</p>
                <p className="text-sm text-gray-200 leading-relaxed mb-4">{event.description}</p>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{event.note}</p>
                <div className="flex flex-wrap gap-2">
                  {event.resources.map(([label, url]) => (
                    <a
                      key={url}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label}: ${event.title}`}
                      className="inline-flex items-center min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium border border-white/15 text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-300"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
