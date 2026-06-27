import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUp, MessageCircle } from 'lucide-react';

const quickLinks = [
  { label: 'Home', path: '/home' },
  { label: 'About Us', path: '/about' },
  { label: 'Vision & Mission', path: '/vision-mission' },
  { label: 'Tooling Solutions', path: '/tooling-solutions' },
  { label: 'Tool Design', path: '/tool-design' },
  { label: 'Fastener Development', path: '/fastener-development' },
  { label: 'Industries', path: '/industries' },
  { label: 'Machine Support', path: '/machine-support' },
  { label: 'Technology', path: '/technology' },
  { label: 'Enquiry', path: '/enquiry' },
  { label: 'Consultation', path: '/consultation' },
  { label: 'Contact', path: '/contact' },
];

const services = [
  'Tungsten Carbide Dies',
  'Cold Forging Dies',
  'CAD Tool Design',
  'Fastener Product Development',
  'Engineering Consultancy',
  'Customized Tooling',
];

export default function Footer() {
  return (
    <>
      {/* CTA banner */}
      <div className="py-12" style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-3">
            Ready to Elevate Your <span className="text-gold-gradient">Tooling Solutions?</span>
          </h2>
          <p className="text-white/80 text-sm mb-6 max-w-2xl mx-auto">
            Partner with Sakthi Forge Tools — 15+ years of precision engineering expertise serving fastener manufacturers across India.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/enquiry"
              className="px-7 py-3 text-sm font-bold text-gray-900 rounded-sm gold-badge transition-all hover:-translate-y-0.5"
            >
              Request a Quote
            </Link>
            <a
              href="https://wa.me/919842160912"
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3 text-sm font-bold text-white rounded-sm border-2 border-white/40 transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              <MessageCircle size={16} className="inline mr-2" />
              WhatsApp Consultation
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <footer className="bg-gray-950 text-gray-400 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Company */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-sm flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}>
                  <span className="text-white font-black text-lg leading-none">S</span>
                </div>
                <div>
                  <div className="font-black text-white text-sm leading-tight">SAKTHI FORGE TOOLS</div>
                  <div className="text-xs text-yellow-400 font-medium tracking-widest">EST. 2010</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed mb-4">
                Leading manufacturer of high-tensile fastener tooling, tungsten carbide dies, and cold forging tools across India.
              </p>
              <div className="text-xs italic" style={{ color: '#DAA520' }}>
                "Customers Return. Quality Remains."
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wide mb-4">Quick Links</h4>
              <ul className="space-y-2 grid grid-cols-2 gap-x-4">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-sm hover:text-yellow-400 transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wide mb-4">Services</h4>
              <ul className="space-y-2">
                {services.map((s) => (
                  <li key={s} className="text-sm flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full" style={{ background: '#DAA520' }} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wide mb-4">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5 text-sm">
                  <Phone size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#DAA520' }} />
                  <a href="tel:+919842160912" className="hover:text-yellow-400 transition-colors">+91 98421 60912</a>
                </li>
                <li className="flex items-start gap-2.5 text-sm">
                  <Mail size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#DAA520' }} />
                  <a href="mailto:sakthiforgetools@gmail.com" className="hover:text-yellow-400 transition-colors break-all">sakthiforgetools@gmail.com</a>
                </li>
                <li className="flex items-start gap-2.5 text-sm">
                  <MapPin size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#DAA520' }} />
                  <span>89, Manmalai K Pudur, Madurai – 625007, Tamil Nadu, India</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} Sakthi Forge Tools. All rights reserved. | Engineering Precision. Forging Excellence.
            </p>
            <div className="flex items-center gap-4">
              <Link
                to="/admin/login"
                className="text-xs text-gray-600 hover:text-yellow-400 transition-colors"
              >
                Admin
              </Link>
              <Link
                to="/home"
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-yellow-400 transition-colors"
              >
                Back to Top
                <ArrowUp size={14} />
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/919842160912"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
        style={{ background: '#25D366' }}
        aria-label="WhatsApp"
      >
        <MessageCircle size={28} className="text-white" />
      </a>
    </>
  );
}
