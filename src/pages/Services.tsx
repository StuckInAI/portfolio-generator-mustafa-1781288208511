import { Link } from 'react-router-dom';
import { Target, Rocket, Users, Sparkles, ArrowRight, Check } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';

const services = [
  {
    icon: Target,
    title: 'Business Strategy',
    desc: 'A clear plan for what to build, who it\'s for, and how to win.',
    points: ['Market positioning', 'Competitive analysis', 'Growth roadmap', '90-day execution plan'],
  },
  {
    icon: Rocket,
    title: 'Product Launch',
    desc: 'Take a new product or feature from rough idea to live launch.',
    points: ['Concept validation', 'GTM strategy', 'Launch playbook', 'Post-launch iteration'],
  },
  {
    icon: Users,
    title: 'Team Coaching',
    desc: 'Help your leaders and teams operate with clarity and momentum.',
    points: ['Operating cadence', '1:1 mentorship', 'Team rituals', 'Hiring frameworks'],
  },
  {
    icon: Sparkles,
    title: 'Brand Identity',
    desc: 'Define a brand voice and visual system that customers remember.',
    points: ['Brand positioning', 'Messaging system', 'Visual direction', 'Style guidelines'],
  },
];

const pricing = [
  { name: 'Sprint', price: '$2.5k', period: '/ one-time', desc: 'A focused 2-week engagement to solve one specific problem.', features: ['Discovery call', 'Strategy doc', '1 round of revisions', '30-min wrap-up'] },
  { name: 'Retainer', price: '$8k', period: '/ month', highlight: true, desc: 'Ongoing advisory for founders who want a strategic partner.', features: ['Weekly sessions', 'Slack access', 'Unlimited async reviews', 'Quarterly planning'] },
  { name: 'Project', price: 'Custom', period: '', desc: 'For bigger initiatives — launches, repositions, transformations.', features: ['Custom scope', 'Dedicated team', 'Hands-on execution', 'Outcome guarantee'] },
];

export default function Services() {
  return (
    <div>
      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-50 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold tracking-widest text-brand uppercase mb-3">Services</p>
          <h1 className="text-4xl md:text-5xl font-bold text-ink leading-tight">
            Strategic support, tailored to where you are.
          </h1>
          <p className="mt-5 text-ink-soft leading-relaxed">
            Whether you're validating a new idea or scaling an established business,
            I offer focused engagements designed around your goals.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-slate-200 p-8 bg-white hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-brand grid place-items-center">
                <s.icon size={22} />
              </div>
              <h3 className="mt-5 text-xl font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-ink-soft leading-relaxed">{s.desc}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-ink-soft">
                    <Check size={16} className="text-brand mt-0.5 flex-shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle center eyebrow="Pricing" title="Simple, transparent packages" subtitle="Pick the engagement that fits your stage. All packages include direct access to me." />
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {pricing.map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl p-8 border ${p.highlight ? 'bg-ink text-white border-ink shadow-2xl scale-[1.02]' : 'bg-white border-slate-200'}`}
              >
                <p className={`text-sm font-semibold ${p.highlight ? 'text-brand' : 'text-brand'}`}>{p.name}</p>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className={`text-4xl font-bold ${p.highlight ? 'text-white' : 'text-ink'}`}>{p.price}</span>
                  <span className={p.highlight ? 'text-slate-300 text-sm' : 'text-ink-soft text-sm'}>{p.period}</span>
                </div>
                <p className={`mt-3 text-sm ${p.highlight ? 'text-slate-300' : 'text-ink-soft'}`}>{p.desc}</p>
                <ul className="mt-6 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2 text-sm ${p.highlight ? 'text-slate-200' : 'text-ink-soft'}`}>
                      <Check size={16} className={p.highlight ? 'text-brand mt-0.5 flex-shrink-0' : 'text-brand mt-0.5 flex-shrink-0'} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold w-full justify-center transition-colors ${
                    p.highlight ? 'bg-white text-ink hover:bg-brand hover:text-white' : 'bg-ink text-white hover:bg-brand'
                  }`}
                >
                  Get Started <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
