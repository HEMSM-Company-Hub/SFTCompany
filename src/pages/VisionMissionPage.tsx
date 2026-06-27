import { Eye, Target, Heart, CheckCircle, Users, TrendingUp } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const coreValues = [
  { label: 'Innovation', icon: Target, desc: 'Continuously advancing tooling technology and design methodologies.' },
  { label: 'Velocity', icon: TrendingUp, desc: 'Delivering precision tooling solutions with speed and efficiency.' },
  { label: 'Growth', icon: Heart, desc: 'Expanding capabilities to serve more industries across India.' },
  { label: 'Customer Satisfaction', icon: Users, desc: 'Building long-term relationships through quality and reliability.' },
  { label: 'Employee Satisfaction', icon: CheckCircle, desc: 'Empowering our team to deliver engineering excellence.' },
];

export default function VisionMissionPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Our Purpose"
        title="VISION &"
        highlight="MISSION"
        subtitle="Guided by core values that drive precision engineering and customer success."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Vision */}
            <div className="industrial-card bg-white p-8 rounded-lg">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-sm flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}>
                  <Eye size={24} className="text-white" />
                </div>
                <h2 className="text-2xl font-black text-gray-900">Our Vision</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
                To be India's most trusted and innovative precision tooling partner — empowering fastener manufacturers with world-class engineering solutions that drive productivity, quality, and growth.
              </p>
              <p className="text-gray-600 leading-relaxed text-sm">
                We envision a future where every fastener manufacturer in India has access to precision tooling technology that meets global standards, enabling them to compete and excel in the international marketplace.
              </p>
            </div>

            {/* Mission */}
            <div className="industrial-card bg-white p-8 rounded-lg">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-sm flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #B8860B, #DAA520)' }}>
                  <Target size={24} className="text-white" />
                </div>
                <h2 className="text-2xl font-black text-gray-900">Our Mission</h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
                To deliver high-performance tungsten carbide tooling, cold forging dies, and engineering consultancy that exceed customer expectations — combining precision manufacturing with technical expertise to solve complex fastener production challenges.
              </p>
              <p className="text-gray-600 leading-relaxed text-sm">
                We are committed to continuous improvement, technological advancement, and building lasting partnerships with our customers through quality, reliability, and engineering excellence.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="text-center mb-10">
            <div className="inline-block section-title-bar text-sm font-bold uppercase tracking-widest mb-4">
              What Drives Us
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-3">
              CORE <span className="text-[#800000]">VALUES</span>
            </h2>
            <div className="section-divider w-32 mx-auto" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {coreValues.map(({ label, icon: Icon, desc }) => (
              <div key={label} className="industrial-card bg-white rounded-lg p-6 text-center">
                <div
                  className="w-14 h-14 mx-auto mb-4 rounded-sm flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}
                >
                  <Icon size={26} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-2">{label}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* Motto banner */}
          <div className="mt-12 text-center py-12 px-6 rounded-lg" style={{ background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)' }}>
            <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.3em] mb-3">Company Motto</p>
            <p className="text-white text-3xl lg:text-4xl font-display font-bold mb-4">
              "Customers Return. <span className="text-gold-gradient">Quality Remains.</span>"
            </p>
            <p className="text-gray-400 text-sm max-w-2xl mx-auto">
              This principle guides every tooling solution we manufacture and every customer relationship we build.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
