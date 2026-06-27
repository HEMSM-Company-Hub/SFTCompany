import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';

const navItems = [
  { label: 'Home', path: '/home' },
  { label: 'About Us', path: '/about' },
  { label: 'Vision & Mission', path: '/vision-mission' },
  { label: 'Tooling Solutions', path: '/tooling-solutions' },
  { label: 'Tool Design', path: '/tool-design' },
  { label: 'Fastener Development', path: '/fastener-development' },
  { label: 'Our Products', path: '/our-products' },
  { label: 'Industries', path: '/industries' },
  { label: 'Machine Support', path: '/machine-support' },
  { label: 'Technology', path: '/technology' },
  { label: 'Enquiry', path: '/enquiry' },
  { label: 'Consultation', path: '/consultation' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDropdown(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      {/* Top info bar */}
      <div className="bg-gray-900 text-gray-300 text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+919842160912" className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors">
              <Phone size={12} />
              +91 98421 60912
            </a>
            <a href="mailto:sakthiforgetools@gmail.com" className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors">
              <Mail size={12} />
              sakthiforgetools@gmail.com
            </a>
          </div>
          <div className="text-yellow-400 font-medium tracking-wide">
            "Customers Return. Quality Remains."
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg border-b border-gray-200' : 'bg-white shadow-md'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/home" className="flex items-center gap-3">
              <img
                src="/images/logo_3.jpeg"
                alt="SFT Logo"
                className="w-10 h-10 rounded-sm object-contain"
              />
              <div>
                <div className="font-black text-gray-900 text-base leading-tight tracking-tight">
                  SAKTHI FORGE TOOLS
                </div>
                <div className="text-xs text-[#800000] font-medium tracking-widest">Tungsten Carbide Tools Manufacturer</div>
              </div>
            </Link>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.slice(0, 7).map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link px-3 py-2 text-sm font-semibold transition-colors ${
                    location.pathname === item.path ? 'text-[#800000]' : 'text-gray-700 hover:text-[#800000]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              {/* More dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setDropdown(true)}
                onMouseLeave={() => setDropdown(false)}
              >
                <button className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-gray-700 hover:text-[#800000] transition-colors">
                  More
                  <ChevronDown size={14} />
                </button>
                {dropdown && (
                  <div className="absolute right-0 top-full bg-white shadow-xl rounded-sm border border-gray-100 py-2 min-w-[200px]">
                    {navItems.slice(7).map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                          location.pathname === item.path ? 'text-[#800000] bg-gray-50' : 'text-gray-700 hover:text-[#800000] hover:bg-gray-50'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/enquiry"
                className="px-5 py-2 text-sm font-bold text-white rounded-sm transition-all hover:opacity-90 hover:shadow-lg"
                style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}
              >
                Request Quote
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              className="lg:hidden p-2 text-gray-700"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-gray-100 bg-white shadow-xl max-h-[80vh] overflow-y-auto">
            <div className="px-6 py-4 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block py-3 text-sm font-semibold border-b border-gray-50 last:border-0 ${
                    location.pathname === item.path ? 'text-[#800000]' : 'text-gray-700'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/enquiry"
                className="block mt-3 px-5 py-3 text-sm font-bold text-white text-center rounded-sm"
                style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}
              >
                Request Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
