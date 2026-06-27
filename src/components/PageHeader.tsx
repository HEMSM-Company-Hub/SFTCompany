interface PageHeaderProps {
  title: string;
  highlight?: string;
  subtitle?: string;
  breadcrumb?: string;
}

export default function PageHeader({ title, highlight, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <div className="pt-12 pb-10" style={{ background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)' }}>
      <div className="max-w-7xl mx-auto px-6 text-center">
        {breadcrumb && (
          <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.3em] mb-3">{breadcrumb}</p>
        )}
        <h1 className="text-4xl lg:text-5xl font-black text-white mb-3">
          {title} {highlight && <span className="text-gold-gradient">{highlight}</span>}
        </h1>
        <div className="section-divider w-32 mx-auto" />
        {subtitle && (
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
