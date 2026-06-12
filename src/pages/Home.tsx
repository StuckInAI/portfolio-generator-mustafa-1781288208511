import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Target, Rocket, Users, Star, CheckCircle2 } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';

const stats = [
  { value: '12+', label: 'Years Experience' },
  { value: '80+', label: 'Projects Delivered' },
  { value: '40+', label: 'Happy Clients' },
  { value: '15', label: 'Industries Served' },
];

const services = [
  { icon: Target, title: 'Business Strategy', desc: 'Clear roadmaps for growth, positioning, and operations.' },
  { icon: Rocket, title: 'Product Launch', desc: 'Take your idea from concept to market with confidence.' },
  { icon: Users, title: 'Team Coaching', desc: 'Build high-performing teams that ship and stay aligned.' },
  { icon: Sparkles, title: 'Brand Identity', desc: 'Craft a brand voice that resonates with your audience.' },
];

const testimonials = [
  { name: 'Priya S.', role: 'Founder, Lumio', text: 'Arjun helped us reposition our SaaS — revenue doubled within two quarters.' },
  { name: 'Marcus T.', role: 'CEO, Northwind Co.', text: 'A rare consultant who understands both numbers and people. Highly recommend.' },
  { name: 'Anita R.', role: 'COO, Brightwave', text: 'The clarity Arjun brought to our team strategy was game-changing.' },
];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-50 via-white to-blue-50" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand/10 blur-3xl -z-10" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-brand-dark/10 blur-3xl -z-10" />

        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-ink-soft shadow-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Available for new projects
            </span>
            <h1 className="mt-5 text-4xl md:text-6xl font-bold leading-tight text-ink">
              Hi, I'm <span className="bg-gradient-to-r from-brand to-brand-dark bg-clip-text text-transparent">Arjun Mehta</span>
            </h1>
            <p className="mt-3 text-lg md:text-xl text-ink-soft font-medium">
              Business Consultant & Product Strategist
            </p>
            <p className="mt-5 text-ink-soft leading-relaxed max-w-lg">
              I help ambitious founders and growing teams turn complex ideas into
              focused strategies, beautiful products, and measurable results.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-6 py-3 text-sm font-semibold hover:bg-brand transition-colors"
              >
                Work With Me <ArrowRight size={16} />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 text-ink px-6 py-3 text-sm font-semibold hover:border-brand hover:text-brand transition-colors"
              >
                View My Work
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-gradient-to-br from-slate-200 to-slate-300" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-xs text-ink-soft mt-1">Trusted by 40+ founders worldwide</p>
              </div>
            </div>
          </div>

          <div className="relative animate-float">
            <div className="absolute inset-0 -m-4 rounded-[2.5rem] bg-gradient-to-br from-brand/20 to-brand-dark/20 blur-2xl" />
            <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-sky-100 to-blue-100 shadow-2xl ring-1 ring-slate-200 aspect-[4/5] grid place-items-center">
              <div className="text-center px-6">
                <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-brand to-brand-dark grid place-items-center text-white text-5xl font-bold shadow-xl">
                  AM
                </div>
                <p className="mt-6 text-ink font-semibold">Add your photo</p>
                <p className="mt-1 text-xs text-ink-soft max-w-[16rem] mx-auto">
                  Drop an image at <code className="bg-white px-1.5 py-0.5 rounded">public/images/profile.png</code> to replace this placeholder.
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl border border-slate-100 px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-100 grid place-items-center">
                <CheckCircle2 className="text-green-600" size={20} />
              </div>
              <div>
                <p className="text-xs text-ink-soft">Project Success</p>
                <p className="text-sm font-bold text-ink">98% delivered on time</p>
              </div>
            </div>
            <div className="absolute -top-5 -right-5 bg-white rounded-2xl shadow-xl border border-slate-100 px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-100 grid place-items-center">
                <Sparkles className="text-brand" size={20} />
              </div>
              <div>
                <p className="text-xs text-ink-soft">Strategy</p>
                <p className="text-sm font-bold text-ink">Built for growth</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT ME PREVIEW */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 md:order-1">
            <div className="absolute inset-0 -m-3 rounded-[2.5rem] bg-gradient-to-br from-brand/20 to-brand-dark/20 blur-2xl" />
            <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-sky-100 to-blue-100 shadow-2xl ring-1 ring-slate-200 aspect-square grid place-items-center">
              <div className="text-center px-6">
                <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-brand to-brand-dark grid place-items-center text-white text-4xl font-bold shadow-xl">
                  AM
                </div>
                <p className="mt-5 text-ink font-semibold">Your photo goes here</p>
                <p className="mt-1 text-xs text-ink-soft">Save as <code className="bg-white px-1.5 py-0.5 rounded">public/images/profile.png</code></p>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <p className="text-xs font-semibold tracking-widest text-brand uppercase mb-3">About Me</p>
            <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight">
              A strategist who loves turning ambiguity into action.
            </h2>
            <p className="mt-5 text-ink-soft leading-relaxed">
              I'm Arjun — a business consultant and product strategist with 12+ years
              of experience partnering with founders, executives, and teams across
              SaaS, fintech, and consumer brands. I believe the best strategies are
              the ones that actually ship.
            </p>
            <p className="mt-4 text-ink-soft leading-relaxed">
              My work blends sharp analytical thinking with a deep respect for the
              people doing the work. Whether it's a 90-day repositioning sprint or a
              long-term growth engagement, I bring clarity, focus, and a bias for
              outcomes.
            </p>
            <ul className="mt-6 space-y-2">
              {[
                'Advised 40+ founders from pre-seed to Series C',
                'Led product strategy through 5x revenue growth',
                'Writer & speaker on strategy and product craft',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink-soft">
                  <CheckCircle2 className="text-brand mt-0.5 shrink-0" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink text-white px-6 py-3 text-sm font-semibold hover:bg-brand transition-colors"
            >
              Read My Full Story <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-slate-100 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-ink">{s.value}</p>
              <p className="text-sm text-ink-soft mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            center
            eyebrow="What I Do"
            title="Services tailored to your stage"
            subtitle="From early concept to scaling growth, I bring focused expertise where it matters most."
          />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s) => (
              <div
                key={s.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-brand hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-50 grid place-items-center text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                  <s.icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-slate-50 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            center
            eyebrow="Kind Words"
            title="What clients are saying"
          />
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
                <div className="flex gap-1 text-amber-500 mb-3">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-ink leading-relaxed">"{t.text}"</p>
                <div className="mt-5 pt-5 border-t border-slate-100">
                  <p className="font-semibold text-ink text-sm">{t.name}</p>
                  <p className="text-xs text-ink-soft">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-3xl bg-gradient-to-br from-ink to-slate-900 text-white px-8 py-14 md:p-16 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-brand/30 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-brand-dark/30 blur-3xl" />
            <div className="relative">
              <h3 className="text-3xl md:text-4xl font-bold">Ready to build something great?</h3>
              <p className="mt-3 text-slate-300 max-w-xl mx-auto">
                Let's hop on a quick call and figure out how I can help you grow.
              </p>
              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-white text-ink px-6 py-3 text-sm font-semibold hover:bg-brand hover:text-white transition-colors"
              >
                Schedule a Call <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
