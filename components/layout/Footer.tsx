import Link from 'next/link';
import { Instagram, Twitter, Facebook, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'Wedding Planning', href: '#' },
    { label: 'Corporate Events', href: '#' },
    { label: 'Concert Production', href: '#' },
    { label: 'Private Parties', href: '#' },
    { label: 'Festival Nights', href: '#' },
  ],
  company: [
    { label: 'About Us', href: '#' },
    { label: 'Our Team', href: '#' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
  ],
};

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <span className="font-cormorant text-4xl italic text-gold-400 block leading-none">Pulse</span>
              <span className="font-cormorant text-base font-light text-cream/60 tracking-[0.3em] uppercase">of the Lake</span>
            </div>
            <p className="text-cream/40 text-sm leading-relaxed mb-8 max-w-xs">
              Western Kenya&apos;s premier luxury event management and entertainment brand. Crafting experiences that last forever.
            </p>
            <div className="flex gap-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 glass-gold flex items-center justify-center text-gold-400/60 hover:text-gold-400 hover:border-gold-400/40 transition-all duration-300 hover:scale-110"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-gold-400 mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-cream/40 text-sm hover:text-cream/80 transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-gold-400 mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-cream/40 text-sm hover:text-cream/80 transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-gold-400 mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-cream/40 text-sm">
                <MapPin size={14} className="mt-1 flex-shrink-0 text-gold-600" />
                <span>Kisumu, Western Kenya<br />Kenya, East Africa</span>
              </li>
              <li className="flex items-center gap-3 text-cream/40 text-sm">
                <Phone size={14} className="flex-shrink-0 text-gold-600" />
                <a href="tel:+254700000000" className="hover:text-cream/80 transition-colors">+254 700 000 000</a>
              </li>
              <li className="flex items-center gap-3 text-cream/40 text-sm">
                <Mail size={14} className="flex-shrink-0 text-gold-600" />
                <a href="mailto:hello@pulseofthelake.co.ke" className="hover:text-cream/80 transition-colors">hello@pulseofthelake.co.ke</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Gold line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-700/30 to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/20 text-xs tracking-wide">
            © {new Date().getFullYear()} Pulse Of The Lake. All rights reserved.
          </p>
          <p className="font-cormorant italic text-gold-600/50 text-sm tracking-wide">
            &quot;Crafting Experiences That Last Forever.&quot;
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <Link key={item} href="#" className="text-cream/20 text-xs hover:text-cream/50 transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
