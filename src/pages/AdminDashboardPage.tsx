import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LogOut, Package, Wrench, Image, Mail, Plus, Pencil, Trash2, X, CheckCircle,
  AlertCircle, Search, ChevronDown, ChevronUp, RefreshCw, Save
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useProducts } from '../hooks/useProducts';
import { useServices } from '../hooks/useServices';
import { useGallery } from '../hooks/useGallery';
import { useEnquiries } from '../hooks/useEnquiries';
import type { Product, Service, GalleryImage } from '../lib/supabase';

type Tab = 'products' | 'services' | 'gallery' | 'enquiries';

export default function AdminDashboardPage() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('products');

  useEffect(() => {
    if (!loading && !user) navigate('/admin/login', { replace: true });
  }, [user, loading, navigate]);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="text-gray-400 text-sm">Loading...</div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col flex-shrink-0">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-sm flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}>
              <span className="text-white font-black text-lg">S</span>
            </div>
            <div>
              <div className="font-black text-sm leading-tight">SAKTHI FORGE</div>
              <div className="text-[10px] text-yellow-400 tracking-widest">ADMIN PANEL</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <SidebarButton active={activeTab === 'products'} onClick={() => setActiveTab('products')} icon={Package} label="Products" />
          <SidebarButton active={activeTab === 'services'} onClick={() => setActiveTab('services')} icon={Wrench} label="Services" />
          <SidebarButton active={activeTab === 'gallery'} onClick={() => setActiveTab('gallery')} icon={Image} label="Gallery" />
          <SidebarButton active={activeTab === 'enquiries'} onClick={() => setActiveTab('enquiries')} icon={Mail} label="Enquiries" />
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-300 hover:text-white hover:bg-gray-800 rounded-sm w-full transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-8">
          {activeTab === 'products' && <ProductsManager />}
          {activeTab === 'services' && <ServicesManager />}
          {activeTab === 'gallery' && <GalleryManager />}
          {activeTab === 'enquiries' && <EnquiriesManager />}
        </div>
      </main>
    </div>
  );
}

function SidebarButton({ active, onClick, icon: Icon, label }: { active: boolean; onClick: () => void; icon: React.ElementType; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-2.5 text-sm font-semibold rounded-sm w-full transition-colors ${
        active ? 'bg-[#800000] text-white' : 'text-gray-300 hover:text-white hover:bg-gray-800'
      }`}
    >
      <Icon size={16} />
      {label}
    </button>
  );
}

/* ─── Products Manager ─── */
function ProductsManager() {
  const { products, loading, createProduct, updateProduct, deleteProduct } = useProducts();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState({ product_name: '', product_description: '', product_image: '' });
  const [search, setSearch] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const filtered = products.filter((p) => p.product_name.toLowerCase().includes(search.toLowerCase()));

  const openCreate = () => {
    setEditing(null);
    setForm({ product_name: '', product_description: '', product_image: '' });
    setModalOpen(true);
    setMessage('');
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setForm({ product_name: p.product_name, product_description: p.product_description, product_image: p.product_image ?? '' });
    setModalOpen(true);
    setMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    if (editing) {
      const { error } = await updateProduct(editing.id, form);
      setMessage(error ? 'Failed to update product.' : 'Product updated successfully.');
    } else {
      const { error } = await createProduct(form);
      setMessage(error ? 'Failed to create product.' : 'Product created successfully.');
    }
    setSubmitting(false);
    if (!message.startsWith('Failed')) setTimeout(() => setModalOpen(false), 800);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    await deleteProduct(id);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Products</h1>
          <p className="text-gray-500 text-sm">Manage your product catalog</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white rounded-sm transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}
        >
          <Plus size={16} />
          Add Product
        </button>
      </div>

      <div className="mb-4 relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]"
        />
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading...</div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Image</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Name</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Description</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {p.product_image ? (
                      <img src={p.product_image} alt="" className="w-12 h-12 object-cover rounded-sm" />
                    ) : (
                      <div className="w-12 h-12 bg-gray-200 rounded-sm" />
                    )}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">{p.product_name}</td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell max-w-xs truncate">{p.product_description}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openEdit(p)} className="p-1.5 text-gray-400 hover:text-[#800000] transition-colors"><Pencil size={14} /></button>
                    <button onClick={() => handleDelete(p.id)} className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-400">No products found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-gray-900">{editing ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setModalOpen(false)} className="p-1 text-gray-400 hover:text-gray-600"><X size={18} /></button>
            </div>
            {message && (
              <div className={`mb-4 p-3 rounded-sm text-sm flex items-center gap-2 ${message.startsWith('Failed') ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                {message.startsWith('Failed') ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
                {message}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Product Name *</label>
                <input required value={form.product_name} onChange={(e) => setForm({ ...form, product_name: e.target.value })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Description *</label>
                <textarea required rows={4} value={form.product_description} onChange={(e) => setForm({ ...form, product_description: e.target.value })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] resize-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Image URL</label>
                <input value={form.product_image} onChange={(e) => setForm({ ...form, product_image: e.target.value })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" placeholder="/images/products/..." />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-900">Cancel</button>
                <button type="submit" disabled={submitting} className="px-6 py-2.5 text-sm font-bold text-white rounded-sm hover:opacity-90 disabled:opacity-50" style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}>
                  <Save size={14} className="inline mr-1.5" />
                  {submitting ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

/* ─── Services Manager ─── */
function ServicesManager() {
  const { services, loading, createService, updateService, deleteService } = useServices();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState({ service_name: '', service_description: '', service_icon: '', service_group: '' });
  const [search, setSearch] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const filtered = services.filter((s) => s.service_name.toLowerCase().includes(search.toLowerCase()));

  const openCreate = () => {
    setEditing(null);
    setForm({ service_name: '', service_description: '', service_icon: 'Cog', service_group: '' });
    setModalOpen(true);
    setMessage('');
  };

  const openEdit = (s: Service) => {
    setEditing(s);
    setForm({ service_name: s.service_name, service_description: s.service_description, service_icon: s.service_icon ?? 'Cog', service_group: s.service_group ?? '' });
    setModalOpen(true);
    setMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    if (editing) {
      const { error } = await updateService(editing.id, form);
      setMessage(error ? 'Failed to update service.' : 'Service updated successfully.');
    } else {
      const { error } = await createService(form);
      setMessage(error ? 'Failed to create service.' : 'Service created successfully.');
    }
    setSubmitting(false);
    if (!message.startsWith('Failed')) setTimeout(() => setModalOpen(false), 800);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    await deleteService(id);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Services</h1>
          <p className="text-gray-500 text-sm">Manage your service offerings</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white rounded-sm hover:opacity-90" style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}>
          <Plus size={16} /> Add Service
        </button>
      </div>

      <div className="mb-4 relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" placeholder="Search services..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full max-w-md pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" />
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading...</div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Name</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Group</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Description</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{s.service_name}</td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{s.service_group}</td>
                  <td className="px-4 py-3 text-gray-500 hidden lg:table-cell max-w-xs truncate">{s.service_description}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openEdit(s)} className="p-1.5 text-gray-400 hover:text-[#800000]"><Pencil size={14} /></button>
                    <button onClick={() => handleDelete(s.id)} className="p-1.5 text-gray-400 hover:text-red-600"><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-400">No services found</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-gray-900">{editing ? 'Edit Service' : 'Add Service'}</h2>
              <button onClick={() => setModalOpen(false)} className="p-1 text-gray-400 hover:text-gray-600"><X size={18} /></button>
            </div>
            {message && (
              <div className={`mb-4 p-3 rounded-sm text-sm flex items-center gap-2 ${message.startsWith('Failed') ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                {message.startsWith('Failed') ? <AlertCircle size={16} /> : <CheckCircle size={16} />}{message}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Service Name *</label>
                <input required value={form.service_name} onChange={(e) => setForm({ ...form, service_name: e.target.value })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Description *</label>
                <textarea required rows={3} value={form.service_description} onChange={(e) => setForm({ ...form, service_description: e.target.value })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Group</label>
                  <input value={form.service_group} onChange={(e) => setForm({ ...form, service_group: e.target.value })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" placeholder="e.g. Tooling Solutions" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Icon</label>
                  <input value={form.service_icon} onChange={(e) => setForm({ ...form, service_icon: e.target.value })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" placeholder="Cog, PenTool, etc." />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-900">Cancel</button>
                <button type="submit" disabled={submitting} className="px-6 py-2.5 text-sm font-bold text-white rounded-sm hover:opacity-90 disabled:opacity-50" style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}>
                  <Save size={14} className="inline mr-1.5" />{submitting ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

/* ─── Gallery Manager ─── */
function GalleryManager() {
  const { images, loading, createImage, updateImage, deleteImage } = useGallery();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryImage | null>(null);
  const [form, setForm] = useState({ image_url: '', image_label: '', image_description: '', image_category: '', display_order: 0 });
  const [search, setSearch] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const filtered = images.filter((img) => img.image_label.toLowerCase().includes(search.toLowerCase()));

  const openCreate = () => {
    setEditing(null);
    setForm({ image_url: '', image_label: '', image_description: '', image_category: '', display_order: images.length + 1 });
    setModalOpen(true);
    setMessage('');
  };

  const openEdit = (img: GalleryImage) => {
    setEditing(img);
    setForm({ image_url: img.image_url, image_label: img.image_label, image_description: img.image_description ?? '', image_category: img.image_category ?? '', display_order: img.display_order });
    setModalOpen(true);
    setMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    if (editing) {
      const { error } = await updateImage(editing.id, form);
      setMessage(error ? 'Failed to update image.' : 'Image updated successfully.');
    } else {
      const { error } = await createImage(form);
      setMessage(error ? 'Failed to add image.' : 'Image added successfully.');
    }
    setSubmitting(false);
    if (!message.startsWith('Failed')) setTimeout(() => setModalOpen(false), 800);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return;
    await deleteImage(id);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Gallery</h1>
          <p className="text-gray-500 text-sm">Manage gallery images</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white rounded-sm hover:opacity-90" style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}>
          <Plus size={16} /> Add Image
        </button>
      </div>

      <div className="mb-4 relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" placeholder="Search images..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full max-w-md pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" />
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading...</div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Image</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Label</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Category</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Order</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((img) => (
                <tr key={img.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3"><img src={img.image_url} alt="" className="w-14 h-14 object-cover rounded-sm" /></td>
                  <td className="px-4 py-3 font-medium text-gray-900">{img.image_label}</td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{img.image_category}</td>
                  <td className="px-4 py-3 text-gray-500 hidden lg:table-cell">{img.display_order}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openEdit(img)} className="p-1.5 text-gray-400 hover:text-[#800000]"><Pencil size={14} /></button>
                    <button onClick={() => handleDelete(img.id)} className="p-1.5 text-gray-400 hover:text-red-600"><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">No images found</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-gray-900">{editing ? 'Edit Image' : 'Add Image'}</h2>
              <button onClick={() => setModalOpen(false)} className="p-1 text-gray-400 hover:text-gray-600"><X size={18} /></button>
            </div>
            {message && (
              <div className={`mb-4 p-3 rounded-sm text-sm flex items-center gap-2 ${message.startsWith('Failed') ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                {message.startsWith('Failed') ? <AlertCircle size={16} /> : <CheckCircle size={16} />}{message}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Image URL *</label>
                <input required value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" placeholder="/images/..." />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Label *</label>
                <input required value={form.image_label} onChange={(e) => setForm({ ...form, image_label: e.target.value })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Description</label>
                <textarea rows={3} value={form.image_description} onChange={(e) => setForm({ ...form, image_description: e.target.value })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Category</label>
                  <input value={form.image_category} onChange={(e) => setForm({ ...form, image_category: e.target.value })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Display Order</label>
                  <input type="number" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: parseInt(e.target.value) || 0 })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-900">Cancel</button>
                <button type="submit" disabled={submitting} className="px-6 py-2.5 text-sm font-bold text-white rounded-sm hover:opacity-90 disabled:opacity-50" style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}>
                  <Save size={14} className="inline mr-1.5" />{submitting ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

/* ─── Enquiries Manager ─── */
function EnquiriesManager() {
  const { enquiries, loading, fetchEnquiries, updateEnquiry, deleteEnquiry } = useEnquiries();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = enquiries.filter((e) => {
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (id: string, status: string) => {
    await updateEnquiry(id, { status });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this enquiry?')) return;
    await deleteEnquiry(id);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Contact Enquiries</h1>
          <p className="text-gray-500 text-sm">Manage customer enquiries and leads</p>
        </div>
        <button onClick={fetchEnquiries} className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 rounded-sm hover:bg-gray-50">
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      <div className="flex flex-wrap gap-4 mb-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search enquiries..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] bg-white">
          <option value="all">All Statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading...</div>
      ) : (
        <div className="space-y-3">
          {filtered.map((e) => (
            <div key={e.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="p-4 flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm ${
                      e.status === 'new' ? 'bg-blue-50 text-blue-700' :
                      e.status === 'contacted' ? 'bg-yellow-50 text-yellow-700' :
                      'bg-green-50 text-green-700'
                    }`}>{e.status}</span>
                    <span className="text-xs text-gray-400">{new Date(e.created_at).toLocaleDateString()}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm">{e.name}{e.company ? ` — ${e.company}` : ''}</h3>
                  <div className="flex flex-wrap gap-3 mt-1 text-xs text-gray-500">
                    <span>{e.email}</span>
                    <span>{e.phone}</span>
                    {e.service && <span className="text-[#800000] font-medium">{e.service}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button onClick={() => setExpandedId(expandedId === e.id ? null : e.id)} className="p-1.5 text-gray-400 hover:text-gray-600">
                    {expandedId === e.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  <button onClick={() => handleDelete(e.id)} className="p-1.5 text-gray-400 hover:text-red-600"><Trash2 size={14} /></button>
                </div>
              </div>
              {expandedId === e.id && (
                <div className="px-4 pb-4 border-t border-gray-100 pt-3">
                  {e.message && <p className="text-sm text-gray-600 mb-3 whitespace-pre-wrap">{e.message}</p>}
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Update Status:</span>
                    <select
                      value={e.status}
                      onChange={(ev) => handleStatusChange(e.id, ev.target.value)}
                      className="px-3 py-1.5 text-xs border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] bg-white"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          ))}
          {filtered.length === 0 && <div className="text-center py-12 text-gray-400">No enquiries found</div>}
        </div>
      )}
    </>
  );
}
