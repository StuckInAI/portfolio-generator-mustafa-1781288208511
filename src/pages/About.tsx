import { Award, BookOpen, Briefcase, Heart } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';

const timeline = [
  { year: '2012', title: 'Started Career', desc: 'Joined a boutique strategy firm advising early-stage tech startups.' },
  { year: '2016', title: 'Led Product at Scale', desc: 'Directed product strategy for a Series B SaaS company through 5x growth.' },
  { year: '2019', title: 'Founded Consultancy', desc: 'Launched my independent practice helping founders launch and scale.' },
  { year: '2023', title: 'Speaking & Writing', desc: 'Began publishing essays and speaking at conferences worldwide.' },
];

const values = [
  { icon: Heart, title: 'Empathy first', desc: 'Great strategy starts with deeply understanding your team and customers.' },
  { icon: Award, title: 'Excellence', desc: 'I bring the same care to a 1-page deck as to a six-month engagement.' },
  { icon: BookOpen, title: 'Always learning', desc: 'The world moves fast — I make sure my thinking stays sharp.' },
  { icon: Briefcase, title: 'Outcomes that ship', desc: 'I measure success by what gets built and the value it creates.' },
];

export default function About() {
  return (
    <div>
      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-semibold tracking-widest text-brand uppercase mb-3">About Me</p>
            <h1 className="text-4xl md:text-5xl font-bold text-ink leading-tight">
              A decade of helping ideas become businesses.
            </h1>
            <p className="mt-5 text-ink-soft leading-relaxed">
              I'm Arjun — strategist, product thinker, and curious human. Over the
              last 12 years I've partnered with founders across SaaS, fintech, and
              consumer brands to turn fuzzy ambitions into focused execution plans
              that ship.
            </p>
            <p className="mt-4 text-ink-soft leading-relaxed">
              When I'm not advising clients, you'll find me writing essays, mentoring
              young product managers, or chasing my next cup of single-origin coffee.
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -m-3 rounded-[2.5rem] bg-gradient-to-br from-brand/20 to-brand-dark/20 blur-2xl" />
            <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-sky-100 to-blue-100 shadow-2xl ring-1 ring-slate-200 aspect-[4/5] grid place-items-center">
              <div className="text-center px-6">
                <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-brand to-brand-dark grid place-items-center text-white text-5xl font-bold shadow-xl">
                  AM
                </div>
                <p className="mt-6 text-ink font-semibold">Add your photo here</p>
                <p className="mt-1 text-xs text-ink-soft max-w-[18rem] mx-auto">
                  Save your picture as <code className="bg-white px-1.5 py-0.5 rounded">public/images/profile.png</code> and it will appear automatically.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle eyebrow="My Values" title="What I believe in" />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-slate-200 p-6 bg-white">
                <div className="w-12 h-12 rounded-xl bg-sky-50 text-brand grid place-items-center">
                  <v.icon size={22} />
                </div>
                <h3 className="mt-5 font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <SectionTitle eyebrow="Journey" title="A few milestones" />
          <div className="mt-12 relative">
            <div className="absolute left-4 top-2 bottom-2 w-px bg-slate-200" />
            <div className="space-y-8">
              {timeline.map((t) => (
                <div key={t.year} className="pl-12 relative">
                  <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-white border-2 border-brand grid place-items-center text-brand text-xs font-bold">
                    •
                  </div>
                  <p className="text-sm font-semibold text-brand">{t.year}</p>
                  <h3 className="text-lg font-bold text-ink mt-1">{t.title}</h3>
                  <p className="text-sm text-ink-soft mt-1 leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
