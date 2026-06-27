import { Wrench, PenTool, Boxes, Factory, ShieldCheck, Cpu } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const techItems = [
  { label: 'EDM Machining', icon: Wrench, desc: 'Electrical discharge machining for intricate tooling profiles and hard materials.' },
  { label: 'CAD/CAM Design', icon: PenTool, desc: 'Advanced CAD/CAM design systems for precision tool engineering and simulation.' },
  { label: 'Tungsten Carbide Technology', icon: Boxes, desc: 'Specialized tungsten carbide processing for high-wear tooling applications.' },
  { label: 'Quality Inspection Systems', icon: Factory, desc: 'Comprehensive quality inspection with advanced measurement and verification systems.' },
];

const capabilities = [
  'High-precision dimensional accuracy',
  'Advanced surface finish treatment',
  'Material hardness optimization',
  'Tool life enhancement',
  'Production efficiency improvement',
  'Quality validation protocols',
];

export default function TechnologyPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Manufacturing Excellence"
        title="TECHNOLOGY &"
        highlight="MANUFACTURING"
        subtitle="Advanced manufacturing technology and precision engineering capabilities."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Tech grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {techItems.map(({ label, icon: Icon, desc }) => (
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

          {/* Capabilities */}
          <div className="rounded-lg p-8" style={{ background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)' }}>
            <div className="text-center mb-8">
              <Cpu size={36} className="mx-auto mb-3" style={{ color: '#DAA520' }} />
              <h3 className="text-2xl font-black text-white">Our Capabilities</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {capabilities.map((cap) => (
                <div key={cap} className="flex items-center gap-3 p-4 rounded-sm" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(218,165,32,0.2)' }}>
                  <ShieldCheck size={18} style={{ color: '#DAA520' }} />
                  <span className="text-gray-300 text-sm font-semibold">{cap}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
