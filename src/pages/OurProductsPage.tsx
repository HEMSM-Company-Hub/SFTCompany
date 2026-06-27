import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Package, RefreshCw } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { getSupabase, type Product } from '../lib/supabase';

const staticProducts: Product[] = [
  {
    id: '1',
    product_name: 'Complex Carbide Die',
    product_description:
      'High-precision complex carbide die engineered for intricate cold forging profiles. Manufactured from premium tungsten carbide grades with superior wear resistance for extended production runs.',
    product_image: '/images/products/Complex_carbide_die.jpg.jpeg',
    created_at: '',
  },
  {
    id: '2',
    product_name: 'Our Tool Designs for End Products',
    product_description:
      'Custom tool designs tailored for specific fastener end products. From concept to production-ready tooling, our engineered dies deliver dimensional accuracy and consistent quality.',
    product_image: '/images/products/Dies_for_end_products.jpg.jpeg',
    created_at: '',
  },
  {
    id: '3',
    product_name: 'Carbide Inserts',
    product_description:
      'Precision-ground tungsten carbide inserts for cold heading and thread rolling applications. Optimized geometry ensures maximum tool life and surface finish on finished fasteners.',
    product_image: '/images/products/Carbide_inserts.jpg.jpeg',
    created_at: '',
  },
  {
    id: '4',
    product_name: 'Precision Punch',
    product_description:
      'High-tensile precision punches ground to tight tolerances for cold forging and cold heading machines. Engineered for repeatability and long service life under high cyclic loads.',
    product_image: '/images/products/Precision_punch.jpg.jpeg',
    created_at: '',
  },
  {
    id: '5',
    product_name: 'Carbide Tools',
    product_description:
      'Complete range of tungsten carbide tooling including dies, punches, and inserts. Purpose-built for cold forging, thread rolling, and high-speed fastener manufacturing environments.',
    product_image: '/images/products/Carbide_tool_set.jpg.jpeg',
    created_at: '',
  },
  {
    id: '6',
    product_name: 'Spindle Die',
    product_description:
      'Precisely engineered spindle dies for cold forging machines. Crafted from premium carbide grades with tight dimensional control to deliver consistent forging accuracy.',
    product_image: '/images/tool-design-services/WhatsApp_Image_2026-06-25_at_9.16.24_PM.jpeg',
    created_at: '',
  },
  {
    id: '7',
    product_name: 'Special Profile Die',
    product_description:
      'Custom-profiled carbide dies for non-standard fastener geometries. Designed using advanced CAD/CAM systems to achieve exact profiles with exceptional surface finish.',
    product_image: '/images/tool-design-gallery/5.jpg.jpg',
    created_at: '',
  },
  {
    id: '8',
    product_name: 'Punch and Die Assembly',
    product_description:
      'Complete punch and die assemblies for multi-stage cold forging. Each assembly is precision-matched and inspected to guarantee accurate progressive forming operations.',
    product_image: '/images/carbide.jpg.jpeg',
    created_at: '',
  },
  {
    id: '9',
    product_name: 'Slot Die',
    product_description:
      'Precision slot dies for fasteners requiring slotted or cross-recessed heads. Manufactured to exacting tolerances for clean, burr-free slot formation on high-speed formers.',
    product_image: '/images/featured-products/WhatsApp_Image_2026-06-25_at_8.07.37_PM copy.jpeg',
    created_at: '',
  },
];

export default function OurProductsPage() {
  const [products, setProducts] = useState<Product[]>(staticProducts);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    setError(null);
    try {
      const client = getSupabase();
      if (!client) {
        setProducts(staticProducts);
        return;
      }
      const { data, error: dbError } = await client
        .from('products')
        .select('*')
        .order('created_at', { ascending: true });

      if (dbError || !data || data.length === 0) {
        setProducts(staticProducts);
      } else {
        setProducts(data as Product[]);
      }
    } catch {
      setProducts(staticProducts);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHeader
        breadcrumb="Precision Tooling Catalog"
        title="OUR"
        highlight="PRODUCTS"
        subtitle="Tungsten carbide dies, punches, inserts, and complete tooling assemblies engineered for the fastener manufacturing industry."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Section intro */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 section-title-bar text-sm font-bold uppercase tracking-widest mb-5">
              <Package size={15} />
              Product Catalog
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-3">
              PRECISION <span className="text-[#800000]">TOOLING RANGE</span>
            </h2>
            <div className="section-divider w-40 mx-auto mb-4" />
            <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed">
              Every product is manufactured to exacting tolerances using premium tungsten carbide grades,
              ensuring maximum tool life and consistent dimensional accuracy.
            </p>
          </div>

          {/* Error state */}
          {error && (
            <div className="mb-8 p-4 rounded-sm border border-red-200 bg-red-50 flex items-center justify-between">
              <span className="text-sm text-red-700">{error}</span>
              <button
                onClick={fetchProducts}
                className="flex items-center gap-1.5 text-xs font-bold text-red-700 hover:text-red-900 transition-colors"
              >
                <RefreshCw size={13} />
                Retry
              </button>
            </div>
          )}

          {/* Loading skeleton */}
          {loading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="rounded-lg overflow-hidden border border-gray-100 animate-pulse">
                  <div className="bg-gray-200" style={{ aspectRatio: '4/3' }} />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-100 rounded w-full" />
                    <div className="h-3 bg-gray-100 rounded w-5/6" />
                    <div className="h-3 bg-gray-100 rounded w-4/6" />
                    <div className="h-8 bg-gray-200 rounded w-36 mt-4" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Product grid */}
          {!loading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Bottom CTA */}
          {!loading && (
            <div className="mt-16 text-center py-12 px-6 rounded-lg" style={{ background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)' }}>
              <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.3em] mb-3">Custom Tooling</p>
              <h3 className="text-2xl lg:text-3xl font-black text-white mb-3">
                Need a <span className="text-gold-gradient">Customized Solution?</span>
              </h3>
              <p className="text-gray-400 text-sm max-w-xl mx-auto mb-6 leading-relaxed">
                We design and manufacture bespoke tooling for non-standard fastener profiles.
                Share your requirements and our engineers will deliver the right solution.
              </p>
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2 px-8 py-3 text-sm font-bold text-white rounded-sm transition-all hover:opacity-90 hover:shadow-xl"
                style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}
              >
                Request a Custom Quote
                <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [imgError, setImgError] = useState(false);
  const fallbackImg = '/images/products/Complex_carbide_die.jpg.jpeg';

  return (
    <div className="group bg-white rounded-lg overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5"
      style={{ borderColor: 'transparent', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = '#D4AF37';
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 20px 40px rgba(128,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'transparent';
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-50" style={{ aspectRatio: '4/3' }}>
        <img
          src={imgError ? fallbackImg : (product.product_image ?? fallbackImg)}
          alt={product.product_name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setImgError(true)}
        />
        {/* Overlay gradient */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(to top, rgba(128,0,0,0.35) 0%, transparent 60%)' }}
        />
        {/* Gold accent bar on hover */}
        <div
          className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
          style={{ background: 'linear-gradient(90deg, #D4AF37, #FFD700)' }}
        />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Name */}
        <h3 className="font-black text-gray-900 text-base mb-2 leading-tight group-hover:text-[#800000] transition-colors duration-200">
          {product.product_name}
        </h3>

        {/* Divider */}
        <div className="w-8 h-0.5 mb-3 transition-all duration-300 group-hover:w-16" style={{ background: 'linear-gradient(90deg, #D4AF37, #FFD700)' }} />

        {/* Description */}
        <p className="text-gray-500 text-sm leading-relaxed mb-5">
          {product.product_description}
        </p>

        {/* CTA */}
        <Link
          to="/enquiry"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white rounded-sm transition-all duration-200 hover:opacity-90 hover:shadow-lg"
          style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}
        >
          Request a Quote
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
