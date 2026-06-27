import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useServices } from '../hooks/useServices';

export default function FastenerDevelopmentPage() {
  const { services } = useServices();
  const devServices = services.filter((s) => s.service_group === 'Product Development');

  const steps = [
    { num: '01', title: 'Requirement Analysis', desc: 'Understanding fastener specifications, material, and application requirements.' },
    { num: '02', title: 'Concept Design', desc: 'CAD-based concept design with simulation and feasibility analysis.' },
    { num: '03', title: 'Prototype Development', desc: 'Rapid prototyping with precision tooling for initial testing.' },
    { num: '04', title: 'Testing & Validation', desc: 'Dimensional inspection, torque testing, and performance validation.' },
    { num: '05', title: 'Production Tooling', desc: 'Production-ready dies, punches, and tooling for full-scale manufacturing.' },
  ];

  return (
    <>
      <PageHeader
        breadcrumb="End-to-End Development"
        title="FASTENER"
        highlight="DEVELOPMENT"
        subtitle="Complete fastener product development from concept and prototype to production tooling and quality validation."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Process steps */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <div className="inline-block section-title-bar text-sm font-bold uppercase tracking-widest mb-4">
                Our Process
              </div>
              <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-3">
                DEVELOPMENT <span className="text-[#800000]">PROCESS</span>
              </h2>
              <div className="section-divider w-32 mx-auto" />
            </div>

            <div className="grid md:grid-cols-5 gap-4">
              {steps.map((step) => (
                <div key={step.num} className="industrial-card bg-white rounded-lg p-6 text-center relative">
                  <div className="text-4xl font-black mb-3" style={{ color: '#DAA520', opacity: 0.3 }}>{step.num}</div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">{step.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">
                Product Development <span className="text-[#800000]">Services</span>
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                From initial concept to production-ready tooling, we provide end-to-end fastener product development
                services tailored to your industry requirements.
              </p>
              <ul className="space-y-3">
                {devServices.map((s) => (
                  <li key={s.id} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#DAA520' }} />
                    <span><strong>{s.service_name}</strong> — {s.service_description}</span>
                  </li>
                ))}
                {devServices.length === 0 && (
                  <>
                    <li className="flex items-start gap-3 text-sm text-gray-700"><CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#DAA520' }} /><span><strong>Fastener Product Development</strong> — End-to-end development from prototype to full-scale production.</span></li>
                    <li className="flex items-start gap-3 text-sm text-gray-700"><CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#DAA520' }} /><span><strong>Prototype Development</strong> — Rapid prototype development and testing for new fastener designs.</span></li>
                    <li className="flex items-start gap-3 text-sm text-gray-700"><CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#DAA520' }} /><span><strong>Production Support</strong> — Ongoing production support to ensure tooling performance.</span></li>
                    <li className="flex items-start gap-3 text-sm text-gray-700"><CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#DAA520' }} /><span><strong>Quality Validation</strong> — Comprehensive quality validation and inspection.</span></li>
                  </>
                )}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="industrial-card rounded-lg overflow-hidden" style={{ aspectRatio: '1/1' }}>
                <img src="/images/faster_tooling1.jpg.jpeg" alt="Tool Design" className="w-full h-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/engineering-solutions/3.jpg.jpg'; }} />
              </div>
              <div className="industrial-card rounded-lg overflow-hidden" style={{ aspectRatio: '1/1' }}>
                <img src="/images/product-showcase/new2.jpg.jpeg" alt="Tool Gallery" className="w-full h-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/engineering-solutions/3.jpg.jpg'; }} />
              </div>
              <div className="industrial-card rounded-lg overflow-hidden col-span-2" style={{ aspectRatio: '16/9' }}>
                <img src="/images/product-showcase/new3.jpg.jpeg" alt="Product Showcase" className="w-full h-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/engineering-solutions/3.jpg.jpg'; }} />
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center py-10 px-6 rounded-lg bg-gray-50 border border-gray-100">
            <h3 className="text-2xl font-black text-gray-900 mb-3">Ready to Develop Your Next Fastener?</h3>
            <p className="text-gray-600 text-sm mb-6 max-w-xl mx-auto">
              Partner with Sakthi Forge Tools for end-to-end fastener product development and precision tooling solutions.
            </p>
            <Link
              to="/enquiry"
              className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white rounded-sm transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}
            >
              Start Your Project
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
