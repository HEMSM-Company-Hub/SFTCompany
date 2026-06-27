import { Link } from 'react-router-dom';
import { Cog, Wrench, Settings, Phone, ArrowRight, CheckCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const supportServices = [
  { title: 'New Machine Setup', desc: 'Tooling design and manufacturing for new cold forging machine installations.', icon: Cog },
  { title: 'Old Machine Refurbishment', desc: 'Replacement tooling and die solutions for existing cold forging machines.', icon: Wrench },
  { title: 'Machine Compatibility', desc: 'Custom tooling compatible with all cold forging machine brands and models.', icon: Settings },
  { title: 'Technical Support', desc: 'Ongoing technical support and tooling optimization for production efficiency.', icon: Phone },
];

const machineTypes = [
  'All New Cold Forging Machines',
  'All Old Cold Forging Machines',
  'Multi-Station Cold Forging',
  'Single-Stroke Cold Forging',
  'Double-Stroke Cold Forging',
  'High-Speed Cold Forging',
];

export default function MachineSupportPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Production Support"
        title="COLD FORGING MACHINE"
        highlight="SUPPORT"
        subtitle="Complete tooling solutions and technical support for all new and old cold forging machines."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {supportServices.map((s) => (
              <div key={s.title} className="industrial-card bg-white rounded-lg p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-sm flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}
                  >
                    <s.icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{s.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Machine types */}
          <div className="rounded-lg p-8" style={{ background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)' }}>
            <div className="text-center mb-8">
              <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.3em] mb-2">Machine Compatibility</p>
              <h3 className="text-2xl font-black text-white">Supported Machine Types</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {machineTypes.map((type) => (
                <div key={type} className="flex items-center gap-2.5 p-4 rounded-sm" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(218,165,32,0.2)' }}>
                  <CheckCircle size={18} style={{ color: '#DAA520' }} />
                  <span className="text-gray-300 text-sm font-semibold">{type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center py-10 px-6 rounded-lg bg-gray-50 border border-gray-100">
            <h3 className="text-2xl font-black text-gray-900 mb-3">Need Machine Support?</h3>
            <p className="text-gray-600 text-sm mb-6 max-w-xl mx-auto">
              Contact us for tooling solutions compatible with your cold forging machines.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white rounded-sm transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}
            >
              Contact Us
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
