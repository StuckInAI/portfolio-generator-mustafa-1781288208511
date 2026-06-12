import { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initial: FormState = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [sent, setSent] = useState<boolean>(false);

  function update(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Persist to localStorage so the user sees their submission survives a refresh.
    try {
      const existing = JSON.parse(localStorage.getItem('contact_messages') || '[]');
      existing.push({ ...form, sentAt: new Date().toISOString() });
      localStorage.setItem('contact_messages', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }
    setSent(true);
    setForm(initial);
    setTimeout(() => setSent(false), 5000);
  }

  return (
    <div>
      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-50 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold tracking-widest text-brand uppercase mb-3">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl font-bold text-ink leading-tight">
            Let's start a conversation.
          </h1>
          <p className="mt-5 text-ink-soft leading-relaxed">
            Have a project in mind, or just want to chat? Drop me a note and I'll get back to you within 1–2 business days.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-5 gap-10">
          <div className="md:col-span-2 space-y-6">
            <div className="rounded-2xl border border-slate-200 p-6 bg-white">
              <div className="w-11 h-11 rounded-xl bg-sky-50 text-brand grid place-items-center">
                <Mail size={20} />
              </div>
              <h3 className="mt-4 font-bold text-ink">Email</h3>
              <p className="text-sm text-ink-soft mt-1">hello@arjunmehta.com</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-6 bg-white">
              <div className="w-11 h-11 rounded-xl bg-sky-50 text-brand grid place-items-center">
                <Phone size={20} />
              </div>
              <h3 className="mt-4 font-bold text-ink">Phone</h3>
              <p className="text-sm text-ink-soft mt-1">+1 (555) 123-4567</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-6 bg-white">
              <div className="w-11 h-11 rounded-xl bg-sky-50 text-brand grid place-items-center">
                <MapPin size={20} />
              </div>
              <h3 className="mt-4 font-bold text-ink">Location</h3>
              <p className="text-sm text-ink-soft mt-1">Bangalore, India · Remote worldwide</p>
            </div>
          </div>

          <div className="md:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 p-8 bg-white space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-medium text-ink">Name</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => update('name', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-ink">Email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => update('email', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-ink">Subject</label>
                <input
                  required
                  value={form.subject}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => update('subject', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
                  placeholder="What's on your mind?"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-ink">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => update('message', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand resize-none"
                  placeholder="Tell me a bit about your project, goals, and timeline..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-6 py-3 text-sm font-semibold hover:bg-brand transition-colors"
              >
                Send Message <Send size={14} />
              </button>
              {sent && (
                <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
                  <CheckCircle2 size={16} /> Thanks! Your message has been saved locally and I'll be in touch.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
