import { useState } from 'react';
import { Send, CheckCircle, Phone, Mail, MapPin } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useEnquiries } from '../hooks/useEnquiries';
import { sendEmail, TEMPLATE_REQUEST_QUOTE } from '../lib/emailjs';

export default function EnquiryPage() {
  const { createEnquiry } = useEnquiries();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', service: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await sendEmail(TEMPLATE_REQUEST_QUOTE, {
        name: form.name,
        company: form.company || 'N/A',
        email: form.email,
        phone: form.phone,
        service: form.service || 'N/A',
        message: form.message || 'N/A',
      });
      await createEnquiry(form);
      setSubmitted(true);
      setForm({ name: '', company: '', email: '', phone: '', service: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    } catch {
      setError('Failed to submit. Please try again or contact us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        breadcrumb="Get In Touch"
        title="CUSTOMER"
        highlight="ENQUIRY"
        subtitle="Request a quote for precision tooling solutions, fastener tooling, or customized tooling requirements."
      />

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact info sidebar */}
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-5 border border-gray-100">
                <div className="w-10 h-10 rounded-sm flex items-center justify-center mb-3" style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}>
                  <Phone size={18} className="text-white" />
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Phone</div>
                <a href="tel:+919842160912" className="text-sm font-bold text-gray-900 hover:text-[#800000]">+91 98421 60912</a>
              </div>

              <div className="bg-white rounded-lg p-5 border border-gray-100">
                <div className="w-10 h-10 rounded-sm flex items-center justify-center mb-3" style={{ background: 'linear-gradient(135deg, #B8860B, #DAA520)' }}>
                  <Mail size={18} className="text-white" />
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Email</div>
                <a href="mailto:sakthiforgetools@gmail.com" className="text-sm font-bold text-gray-900 hover:text-[#800000] break-all">sakthiforgetools@gmail.com</a>
              </div>

              <div className="bg-white rounded-lg p-5 border border-gray-100">
                <div className="w-10 h-10 rounded-sm flex items-center justify-center mb-3" style={{ background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)' }}>
                  <MapPin size={18} className="text-yellow-400" />
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Address</div>
                <div className="text-sm font-semibold text-gray-700 leading-relaxed">
                  89, Manmalai K Pudur,<br />Madurai – 625007,<br />Tamil Nadu, India
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 bg-white rounded-lg p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-1">Request a Quote</h3>
              <p className="text-gray-500 text-sm mb-6">Fill the form below and our team will get back to you.</p>

              {submitted && (
                <div className="mb-5 p-4 rounded-sm flex items-center gap-2" style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid #22c55e' }}>
                  <CheckCircle size={18} className="text-green-600" />
                  <span className="text-sm font-semibold text-green-700">Thank you! Your request has been submitted successfully.</span>
                </div>
              )}

              {error && (
                <div className="mb-5 p-4 rounded-sm flex items-center gap-2" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444' }}>
                  <span className="text-sm font-semibold text-red-700">{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Company</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] transition-colors"
                      placeholder="Company name"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] transition-colors"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] transition-colors"
                      placeholder="+91"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Service Required</label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] transition-colors bg-white"
                  >
                    <option value="">Select a service</option>
                    <option>Tungsten Carbide Dies</option>
                    <option>Cold Forging Dies</option>
                    <option>CAD Tool Design</option>
                    <option>Fastener Product Development</option>
                    <option>Engineering Consultancy</option>
                    <option>Customized Tooling</option>
                    <option>Cold Forging Machine Support</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Message</label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] transition-colors resize-none"
                    placeholder="Describe your tooling requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white rounded-sm transition-all hover:opacity-90 hover:shadow-lg disabled:opacity-50"
                  style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}
                >
                  <Send size={16} />
                  {submitting ? 'Submitting...' : 'Submit Enquiry'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
