import { Link } from 'react-router-dom';
import { ArrowRight, Cog, PenTool, FlaskConical } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useServices } from '../hooks/useServices';

export default function ToolingSolutionsPage() {
  const { services, loading } = useServices();

  const serviceGroups = [
    { title: 'Tooling Solutions', icon: Cog, items: services.filter((s) => s.service_group === 'Tooling Solutions') },
    { title: 'Design & Engineering', icon: PenTool, items: services.filter((s) => s.service_group === 'Design & Engineering') },
    { title: 'Product Development', icon: FlaskConical, items: services.filter((s) => s.service_group === 'Product Development') },
  ];

  const featuredProducts = [
    { name: 'Tungsten Carbide Converging Die', img: '/images/featured-products/new1.jpgg.jpg copy.jpeg', tag: 'Featured' },
    { name: 'Precision Carbide Die Insert', img: '/images/featured-products/new22.jpg.jpeg', tag: 'Precision' },
    { name: 'Carbide Die Assembly', img: '/images/carbide.jpg.jpeg', tag: 'Assembly' },
    { name: 'Tungsten Carbide Sleeve / Die Casing', img: '/images/featured-products/four.jpg.jpeg', tag: 'Premium' },
  ];

  return (
    <>
      <PageHeader
        breadcrumb="What We Do"
        title="TOOLING"
        highlight="SOLUTIONS"
        subtitle="Complete tooling solutions from concept and design to production-ready tooling for cold forging machines."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-6 mb-16">
            {serviceGroups.map((group) => (
              <div key={group.title} className="industrial-card bg-white rounded-lg p-7">
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-12 h-12 rounded-sm flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}
                  >
                    <group.icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{group.title}</h3>
                </div>
                {loading ? (
                  <div className="space-y-2.5 animate-pulse">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="h-4 bg-gray-200 rounded w-3/4" />
                    ))}
                  </div>
                ) : (
                  <ul className="space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item.id} className="flex items-center gap-2.5 text-sm text-gray-700">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#DAA520' }} />
                        {item.service_name}
                      </li>
                    ))}
                    {group.items.length === 0 && (
                      <li className="text-sm text-gray-400 italic">No services listed</li>
                    )}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Featured products */}
          <div className="text-center mb-10">
            <div className="inline-block section-title-bar text-sm font-bold uppercase tracking-widest mb-4">
              Our Products
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-3">
              FEATURED <span className="text-[#800000]">PRODUCTS</span>
            </h2>
            <div className="section-divider w-32 mx-auto" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((p) => (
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
                    Professional cold forging and fastener tooling component manufactured by Sakthi Forge Tools.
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
    </>
  );
}
