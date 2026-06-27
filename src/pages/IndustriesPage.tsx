import { Factory, Car, Building2, Cable, Construction, PenTool } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const industries = [
  { icon: Factory, label: 'Fastener Manufacturing', desc: 'Precision tooling for high-volume fastener production, including bolts, nuts, screws, and rivets.' },
  { icon: Car, label: 'Automobile Industry', desc: 'Cold forging and precision tools for automotive component manufacturing, including engine parts and chassis components.' },
  { icon: Building2, label: 'Plastic & Rubber', desc: 'Specialized tooling for plastic molding, rubber forming, and polymer processing applications.' },
  { icon: Cable, label: 'Wire & Cable', desc: 'Precision dies and tooling for wire drawing, cable manufacturing, and metal forming processes.' },
  { icon: Construction, label: 'Construction', desc: 'Heavy-duty tooling for construction fastener manufacturing, including anchor bolts, threaded rods, and structural fasteners.' },
  { icon: PenTool, label: 'Die Manufacturing', desc: 'Custom die design and manufacturing for specialized industrial applications and custom tooling needs.' },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Industries We Serve"
        title="INDUSTRIES"
        highlight="WE SERVE"
        subtitle="Precision tooling solutions across diverse manufacturing sectors in India."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map(({ label, icon: Icon, desc }) => (
              <div key={label} className="industrial-card bg-white rounded-lg p-7">
                <div
                  className="w-14 h-14 rounded-sm flex items-center justify-center mb-4"
                  style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}
                >
                  <Icon size={26} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{label}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="py-12" style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black text-white mb-3">
            Serving <span className="text-gold-gradient">India's Industries</span>
          </h2>
          <p className="text-white/80 text-sm mb-6 max-w-2xl mx-auto">
            From fastener manufacturing to automotive precision engineering, we deliver tooling solutions that drive production excellence.
          </p>
        </div>
      </div>
    </>
  );
}
