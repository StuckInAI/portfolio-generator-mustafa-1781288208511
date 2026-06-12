import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';

type Project = {
  id: number;
  title: string;
  category: string;
  summary: string;
  result: string;
  gradient: string;
};

const projects: Project[] = [
  { id: 1, title: 'Lumio SaaS Repositioning', category: 'Strategy', summary: 'Repositioned a B2B SaaS platform from generic CRM to vertical-focused leader.', result: '2x ARR in 6 months', gradient: 'from-sky-400 to-blue-600' },
  { id: 2, title: 'Northwind Mobile Launch', category: 'Product', summary: 'Led GTM and launch of a consumer mobile app across 3 markets.', result: '120k downloads in week 1', gradient: 'from-purple-400 to-indigo-600' },
  { id: 3, title: 'Brightwave Team OS', category: 'Coaching', summary: 'Designed an operating cadence for a fast-growing 60-person team.', result: '30% velocity increase', gradient: 'from-emerald-400 to-teal-600' },
  { id: 4, title: 'Atlas Brand System', category: 'Brand', summary: 'Crafted a complete brand and messaging system for a fintech startup.', result: 'Closed Series A in 4 months', gradient: 'from-amber-400 to-orange-600' },
  { id: 5, title: 'Quill Editorial Strategy', category: 'Strategy', summary: 'Built a content engine and editorial calendar for a media startup.', result: '5x organic traffic', gradient: 'from-rose-400 to-pink-600' },
  { id: 6, title: 'Vector AI Positioning', category: 'Product', summary: 'Helped an AI startup carve out a defensible niche in a crowded market.', result: 'Acquired in 14 months', gradient: 'from-cyan-400 to-sky-600' },
];

const filters = ['All', 'Strategy', 'Product', 'Coaching', 'Brand'];

export default function Portfolio() {
  const [active, setActive] = useState<string>('All');

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-50 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold tracking-widest text-brand uppercase mb-3">Portfolio</p>
          <h1 className="text-4xl md:text-5xl font-bold text-ink leading-tight">
            Selected work, real outcomes.
          </h1>
          <p className="mt-5 text-ink-soft leading-relaxed">
            A snapshot of recent engagements across strategy, product, coaching, and brand.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle title="Case studies" eyebrow="Recent" />

          <div className="mt-8 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === f ? 'bg-ink text-white' : 'bg-white border border-slate-200 text-ink-soft hover:border-brand hover:text-brand'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <article key={p.id} className="group rounded-2xl overflow-hidden border border-slate-200 bg-white hover:shadow-xl transition-shadow">
                <div className={`h-44 bg-gradient-to-br ${p.gradient} relative`}>
                  <div className="absolute inset-0 grid place-items-center text-white font-bold text-xl opacity-90">
                    {p.title.split(' ').map((w) => w[0]).join('').slice(0, 3)}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-brand uppercase tracking-wider">{p.category}</span>
                    <ArrowUpRight size={18} className="text-ink-soft group-hover:text-brand transition-colors" />
                  </div>
                  <h3 className="mt-3 font-bold text-ink text-lg leading-tight">{p.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft leading-relaxed">{p.summary}</p>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <p className="text-xs text-ink-soft">Outcome</p>
                    <p className="text-sm font-semibold text-ink mt-0.5">{p.result}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
