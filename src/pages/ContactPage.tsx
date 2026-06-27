import { Phone, Mail, MapPin, MessageCircle, Clock, Building2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function ContactPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Reach Us"
        title="CONTACT"
        highlight="US"
        subtitle="Get in touch with Sakthi Forge Tools for precision tooling solutions and engineering consultancy."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Contact cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Phone */}
            <a href="tel:+919842160912" className="industrial-card bg-white rounded-lg p-7 text-center">
              <div className="w-14 h-14 mx-auto rounded-sm flex items-center justify-center mb-4" style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}>
                <Phone size={26} className="text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-1">Phone</h3>
              <p className="text-gray-600 text-sm">+91 98421 60912</p>
            </a>

            {/* Email */}
            <a href="mailto:sakthiforgetools@gmail.com" className="industrial-card bg-white rounded-lg p-7 text-center">
              <div className="w-14 h-14 mx-auto rounded-sm flex items-center justify-center mb-4" style={{ background: 'linear-gradient(135deg, #B8860B, #DAA520)' }}>
                <Mail size={26} className="text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-1">Email</h3>
              <p className="text-gray-600 text-sm break-all">sakthiforgetools@gmail.com</p>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919842160912"
              target="_blank"
              rel="noreferrer"
              className="industrial-card bg-white rounded-lg p-7 text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-sm flex items-center justify-center mb-4" style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                <MessageCircle size={26} className="text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-1">WhatsApp</h3>
              <p className="text-gray-600 text-sm">+91 98421 60912</p>
            </a>
          </div>

          {/* Address card */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="industrial-card bg-white rounded-lg p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)' }}>
                  <Building2 size={22} className="text-yellow-400" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Sakthi Forge Tools</h3>
                  <p className="text-gray-500 text-xs">Precision Tooling Manufacturer • Est. 2010</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 flex-shrink-0" style={{ color: '#DAA520' }} />
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Address</div>
                    <div className="text-sm font-semibold text-gray-700 leading-relaxed">
                      89, Manmalai K Pudur,<br />
                      Madurai – 625007,<br />
                      Tamil Nadu, India
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={18} className="mt-0.5 flex-shrink-0" style={{ color: '#DAA520' }} />
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Phone</div>
                    <a href="tel:+919842160912" className="text-sm font-semibold text-gray-700 hover:text-[#800000]">+91 98421 60912</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail size={18} className="mt-0.5 flex-shrink-0" style={{ color: '#DAA520' }} />
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Email</div>
                    <a href="mailto:sakthiforgetools@gmail.com" className="text-sm font-semibold text-gray-700 hover:text-[#800000] break-all">sakthiforgetools@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock size={18} className="mt-0.5 flex-shrink-0" style={{ color: '#DAA520' }} />
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Business Hours</div>
                    <div className="text-sm font-semibold text-gray-700">Monday – Saturday: 9:00 AM – 6:00 PM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Location info card (no iframe) */}
            <div className="rounded-lg p-8 flex flex-col justify-center" style={{ background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)' }}>
              <MapPin size={40} className="mb-4" style={{ color: '#DAA520' }} />
              <h3 className="text-white font-bold text-xl mb-3">Our Location</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Sakthi Forge Tools is located in Madurai, Tamil Nadu — serving fastener manufacturers across India with precision tooling solutions since 2010.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-300">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#DAA520' }} />
                  Madurai, Tamil Nadu
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#DAA520' }} />
                  Serving All India
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#DAA520' }} />
                  15+ Years of Experience
                </div>
              </div>
              <a
                href="https://wa.me/919842160912"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-gray-900 rounded-sm gold-badge transition-all hover:-translate-y-0.5 w-fit"
              >
                <MessageCircle size={16} />
                Contact via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
