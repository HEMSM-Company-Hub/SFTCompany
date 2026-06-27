import PageHeader from '../components/PageHeader';

const journeyPoints = [
  'Founded in 2010, Sakthi Forge Tools has been serving the fasteners industry with high-tensile fastener tools manufacturing, delivering precision-engineered tooling solutions and reliable support for fastener production requirements.',
  'Since 2010, SFT has been providing tooling solutions, engineering support, and consultancy services to fastener manufacturers across India.',
  'Over the years, SFT has expanded its capabilities in tungsten carbide dies, cold forging tooling, tool design, fastener product development, manufacturing support, and engineering consultancy.',
  'Today, Sakthi Forge Tools proudly serves fastener industries across India, helping customers improve productivity, reduce downtime, achieve dimensional accuracy, and enhance product quality.',
  'With more than 15 years of industry experience, SFT has built a strong reputation for quality, reliability, innovation, engineering excellence, and customer satisfaction.',
];

const milestones = [
  { year: '2010', title: 'Sakthi Forge Tools Founded', desc: 'Established in Madurai, Tamil Nadu to serve the fastener manufacturing industry with precision tooling solutions.' },
  { year: '2012', title: 'Expansion into Tungsten Carbide Tooling', desc: 'Expanded capabilities in high-performance tungsten carbide dies for cold forging applications.' },
  { year: '2014', title: 'Advanced Cold Forging Tool Development', desc: 'Developed specialized cold forging tooling solutions for high-tensile fastener manufacturing.' },
  { year: '2016', title: 'CAD Tool Design & Engineering Services', desc: 'Introduced advanced CAD/CAM tool design and engineering consultancy services.' },
  { year: '2018', title: 'Fastener Product Development Solutions', desc: 'Launched complete fastener product development from concept to production-ready tooling.' },
  { year: '2021', title: 'Consultancy Services Across India', desc: 'Extended technical consultancy and manufacturing support to fastener industries across India.' },
  { year: '2025', title: 'Trusted Partner for Leading Fastener Manufacturers', desc: 'Recognized as a trusted long-term partner for leading fastener manufacturers nationwide.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Our Story"
        title="OUR JOURNEY"
        highlight="SINCE 2010"
        subtitle="Sakthi Forge Tools (SFT) — 15+ years of precision tooling excellence serving fastener manufacturers across India."
      />

      <section className="py-16 bg-white industrial-pattern">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-5">
              {journeyPoints.map((point, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}
                    >
                      {i + 1}
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-[15px]">{point}</p>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className="industrial-card bg-white p-6 rounded-lg">
                <img
                  src="/images/engg1.jpg.jpeg"
                  alt="Engineering Solutions"
                  className="w-full rounded-sm mb-4"
                  style={{ aspectRatio: '4/3', objectFit: 'cover' }}
                />
                <h3 className="font-bold text-gray-900 text-lg mb-2">Engineering Excellence</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Precision tooling solutions manufactured with advanced technology and rigorous quality standards.
                </p>
              </div>

              <div className="industrial-card bg-white p-6 rounded-lg">
                <img
                  src="/images/tool.jpg.jpeg"
                  alt="Tool Design Services"
                  className="w-full rounded-sm mb-4"
                  style={{ aspectRatio: '4/3', objectFit: 'cover' }}
                />
                <h3 className="font-bold text-gray-900 text-lg mb-2">Tool Design Expertise</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  CAD-based tool design and engineering consultancy for fastener manufacturing industries.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 text-center py-10 px-6 rounded-lg" style={{ background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)' }}>
            <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.3em] mb-3">Company Tagline</p>
            <p className="text-white text-2xl lg:text-3xl font-display font-bold">
              Engineering Precision. Forging Excellence. <span className="text-gold-gradient">Driving Fastener Innovation.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-block section-title-bar text-sm font-bold uppercase tracking-widest mb-4">
              Milestones
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-3">
              OUR <span className="text-[#800000]">TIMELINE</span>
            </h2>
            <div className="section-divider w-32 mx-auto" />
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 timeline-line md:-translate-x-1/2" />

            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`relative flex flex-col md:flex-row items-start gap-6 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full -translate-x-1/2 mt-2 z-10" style={{ background: 'linear-gradient(135deg, #DAA520, #FFD700)', boxShadow: '0 0 0 4px rgba(218,165,32,0.2)' }} />

                  <div className="hidden md:block md:w-1/2" />

                  <div className={`pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                    <div className="industrial-card bg-white p-6 rounded-lg">
                      <div
                        className="inline-block px-3 py-1 rounded-sm text-white text-sm font-black mb-3"
                        style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}
                      >
                        {m.year}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{m.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
