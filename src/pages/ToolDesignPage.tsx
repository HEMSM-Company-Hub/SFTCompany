import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useGallery } from '../hooks/useGallery';

const designLabels = [
  'Tool Design Solutions',
  'Precision Engineering Design',
  'Tool Development Components',
  'Fastener Tool Design',
  'Customized Tooling Systems',
  'Engineering Design Excellence',
];

export default function ToolDesignPage() {
  const { images, loading } = useGallery();

  return (
    <>
      <PageHeader
        breadcrumb="Design Gallery"
        title="TOOL DESIGN"
        highlight="GALLERY"
        subtitle="A showcase of our precision tool design solutions, engineering components, and fastener tooling development."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="gallery-item industrial-card bg-white rounded-lg overflow-hidden animate-pulse">
                  <div className="bg-gray-200" style={{ aspectRatio: '4/3' }} />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-100 rounded w-full" />
                  </div>
                </div>
              ))
            ) : (
              images.map((item) => (
                <div key={item.id} className="gallery-item industrial-card bg-white rounded-lg overflow-hidden">
                  <div className="product-img-wrap relative" style={{ aspectRatio: '4/3' }}>
                    <img
                      src={item.image_url}
                      alt={item.image_label}
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/engineering-solutions/3.jpg.jpg'; }}
                    />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)' }} />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-white font-bold text-sm leading-tight">{item.image_label}</h3>
                    </div>
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(218,165,32,0.95)' }}>
                      <span className="text-white text-xs font-black">SFT</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-500 text-xs leading-relaxed">{item.image_description}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Design labels strip */}
          <div className="rounded-lg p-8" style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {designLabels.map((label) => (
                <div key={label} className="text-center">
                  <div className="w-10 h-10 mx-auto mb-2 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,215,0,0.2)', border: '1px solid #FFD700' }}>
                    <span className="text-yellow-400 font-black text-sm">✓</span>
                  </div>
                  <div className="text-white text-xs font-semibold leading-tight">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center py-10 px-6 rounded-lg bg-gray-50 border border-gray-100">
            <h3 className="text-2xl font-black text-gray-900 mb-3">Need Custom Tool Design?</h3>
            <p className="text-gray-600 text-sm mb-6 max-w-xl mx-auto">
              Our engineering team provides CAD tool design, die design, and customized tooling solutions for your specific requirements.
            </p>
            <Link
              to="/enquiry"
              className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white rounded-sm transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}
            >
              Request a Quote
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
