import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Github, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 font-bold text-lg text-white">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand to-brand-dark grid place-items-center">A</span>
            <span>Arjun Mehta</span>
          </div>
          <p className="mt-3 text-sm text-slate-400 max-w-sm">
            Business consultant and product strategist helping founders ship better, faster.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Navigate</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-white">Portfolio</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Connect</h4>
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 rounded-full bg-slate-800 grid place-items-center hover:bg-brand transition-colors" aria-label="LinkedIn"><Linkedin size={16} /></a>
            <a href="#" className="w-9 h-9 rounded-full bg-slate-800 grid place-items-center hover:bg-brand transition-colors" aria-label="Twitter"><Twitter size={16} /></a>
            <a href="#" className="w-9 h-9 rounded-full bg-slate-800 grid place-items-center hover:bg-brand transition-colors" aria-label="GitHub"><Github size={16} /></a>
            <a href="mailto:hello@example.com" className="w-9 h-9 rounded-full bg-slate-800 grid place-items-center hover:bg-brand transition-colors" aria-label="Email"><Mail size={16} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Arjun Mehta. All rights reserved.
      </div>
    </footer>
  );
}
