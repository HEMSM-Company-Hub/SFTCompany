import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Star, Award, MapPin, Shield } from 'lucide-react';

const badges = [
  { label: 'Since 2010', icon: Star },
  { label: '15+ Years Experience', icon: Award },
  { label: 'Serving Across India', icon: MapPin },
  { label: 'Precision Engineering', icon: Shield },
];

const products = [
  {
    name: 'Tungsten Carbide Converging Die',
    img: '/images/featured-products/new1.jpgg.jpg.jpeg',
    tag: 'Featured',
  },
  {
    name: 'Precision Carbide Die Insert',
    img: '/images/featured-products/new.jpg.jpeg',
    tag: 'Precision',
  },
  {
    name: 'Carbide Die Assembly',
    img: '/images/carbide.jpg.jpeg',
    tag: 'Assembly',
  },
  {
    name: 'Tungsten Carbide Sleeve / Die Casing',
    img: '/images/featured-products/four.jpg.jpeg',
    tag: 'Premium',
  },
];

const showcase = [
  {
    name: 'Product Showcase',
    img: '/images/product-showcase/4.jpg.jpg',
    label: 'Precision Tooling Component',
  },
  {
    name: 'Tool Design Services',
    img: '/images/engineering-solutions/3.jpg.jpg',
    label: 'Engineering Design Solution',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gray-950">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url('/images/engineering-solutions/3.jpg.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'grayscale(30%)',
            }}
          />
          <div className="hero-overlay absolute inset-0" />
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'linear-gradient(rgba(218,165,32,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(218,165,32,0.3) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 gold-badge px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8">
                <span className="w-1.5 h-1.5 bg-[#800000] rounded-full" />
                Precision Tooling Since 2010
                <span className="w-1.5 h-1.5 bg-[#800000] rounded-full" />
              </div>

              <h1 className="text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-6">
                <span className="block">Engineering</span>
                <span className="block text-gold-gradient">Precision.</span>
                <span className="block">Forging</span>
                <span className="block" style={{ color: '#800000' }}>Excellence.</span>
              </h1>

              <p className="text-gray-300 text-lg leading-relaxed mb-4 max-w-xl">
                India's trusted manufacturer of <strong className="text-white">Tungsten Carbide Dies</strong>, Cold Forging Tools, and precision tooling solutions for fastener manufacturing industries.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-xl">
                Driving Fastener Innovation — from concept and design to production-ready tooling across automobile, fastener, plastic, and die manufacturing industries.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Link
                  to="/enquiry"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-white rounded-sm transition-all hover:opacity-90 hover:shadow-2xl hover:-translate-y-0.5"
                  style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}
                >
                  Request a Quote
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://wa.me/919842160912"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold border-2 rounded-sm transition-all hover:-translate-y-0.5"
                  style={{ borderColor: '#25D366', color: '#25D366' }}
                >
                  <MessageCircle size={16} />
                  WhatsApp Us
                </a>
              </div>

              <div className="flex flex-wrap gap-3">
                {badges.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ background: 'rgba(218,165,32,0.15)', border: '1px solid rgba(218,165,32,0.4)', color: '#FFD700' }}
                  >
                    <Icon size={12} />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div
                className="absolute -top-6 -right-6 w-40 h-40 rounded-full opacity-20"
                style={{ background: 'radial-gradient(circle, #DAA520, transparent)' }}
              />
              <div
                className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full opacity-15"
                style={{ background: 'radial-gradient(circle, #800000, transparent)' }}
              />
            </div>
          </div>

          <div
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px rounded-lg overflow-hidden"
            style={{ background: 'rgba(218,165,32,0.3)' }}
          >
            {[
              { value: '15+', label: 'Years of Excellence' },
              { value: '500+', label: 'Tooling Solutions' },
              { value: '50+', label: 'Industry Clients' },
              { value: '100%', label: 'Quality Assurance' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center py-5 px-4"
                style={{ background: 'rgba(255,255,255,0.04)' }}
              >
                <div className="text-3xl font-black text-gold-gradient">{stat.value}</div>
                <div className="text-gray-400 text-xs font-medium mt-1 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block section-title-bar text-sm font-bold uppercase tracking-widest mb-4">
              Our Products
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-3">
              FEATURED <span className="text-[#800000]">PRODUCTS</span>
            </h2>
            <div className="section-divider w-32 mx-auto" />
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm">
              High-performance tungsten carbide tooling and cold forging components engineered for precision fastener manufacturing.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <div key={p.name} className="industrial-card bg-white rounded-lg overflow-hidden group">
                <div className="product-img-wrap relative" style={{ aspectRatio: '1/1' }}>
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/engineering-solutions/3.jpg.jpg'; }}
                  />
                  <div className="absolute top-3 left-3 gold-badge px-2.5 py-1 text-xs font-bold rounded-sm">
                    {p.tag}
                  </div>
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 50%)' }} />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight">{p.name}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed mb-4">
                    Professional cold forging and fastener tooling component manufactured by Sakthi Forge Tools for high-performance industrial applications.
                  </p>
                  <Link
                    to="/enquiry"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide transition-colors"
                    style={{ color: '#800000' }}
                  >
                    Request Quote
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block section-title-bar text-sm font-bold uppercase tracking-widest mb-4">
              Showcase
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-3">
              PRODUCT <span className="text-[#800000]">SHOWCASE</span>
            </h2>
            <div className="section-divider w-32 mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {showcase.map((item) => (
              <div key={item.name} className="industrial-card bg-white rounded-lg overflow-hidden">
                <div className="product-img-wrap relative" style={{ aspectRatio: '4/3' }}>
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/engineering-solutions/3.jpg.jpg'; }}
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)' }} />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-lg">{item.name}</h3>
                    <p className="text-yellow-400 text-sm">{item.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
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
            <Link
              to="/consultation"
              className="px-7 py-3 text-sm font-bold text-white rounded-sm border-2 border-white/40 transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
