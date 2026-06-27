import { useState } from 'react';
import { Calendar, Clock, User, Building2, Mail, Phone, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useEnquiries } from '../hooks/useEnquiries';
import { sendEmail, TEMPLATE_CONSULTATION } from '../lib/emailjs';

export default function ConsultationPage() {
  const { createEnquiry } = useEnquiries();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await sendEmail(TEMPLATE_CONSULTATION, {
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
        breadcrumb="Expert Guidance"
        title="BOOK"
        highlight="CONSULTATION"
        subtitle="Schedule a one-on-one consultation with our engineering team for tooling solutions, fastener development, and machine support."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-3">Why Consult With Us?</h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Our engineers bring 15+ years of experience in precision tooling, cold forging, and fastener manufacturing.
                  Whether you need a new tooling design, machine troubleshooting, or process optimization, we provide actionable guidance.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: User, title: 'Personalized Advice', desc: 'One-on-one discussion tailored to your production challenges.' },
                  { icon: Building2, title: 'On-Site Visits', desc: 'Engineers available for on-site assessment at your facility.' },
                  { icon: Clock, title: 'Quick Turnaround', desc: 'Preliminary recommendations within 24–48 hours.' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 border border-gray-100">
                    <div className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #600000, #800000)' }}>
                      <item.icon size={18} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{item.title}</h4>
                      <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-1">Book Your Consultation</h3>
              <p className="text-gray-500 text-sm mb-6">Tell us about your requirements and we will schedule a call.</p>

              {submitted && (
                <div className="mb-5 p-4 rounded-sm flex items-center gap-2" style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid #22c55e' }}>
                  <CheckCircle size={18} className="text-green-600" />
                  <span className="text-sm font-semibold text-green-700">Thank you! Your request has been submitted successfully.</span>
                </div>
              )}

              {error && (
                <div className="mb-5 p-4 rounded-sm flex items-center gap-2" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444' }}>
                  <AlertCircle size={18} className="text-red-600" />
                  <span className="text-sm font-semibold text-red-700">{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Name *</label>
                    <div className="relative">
                      <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" placeholder="Your name" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Company</label>
                    <div className="relative">
                      <Building2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" placeholder="Company name" />
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Email *</label>
                    <div className="relative">
                      <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" placeholder="you@email.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Phone *</label>
                    <div className="relative">
                      <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000]" placeholder="+91" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Consultation Topic</label>
                  <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] bg-white">
                    <option value="">Select a topic</option>
                    <option>Tool Design & Engineering</option>
                    <option>Fastener Product Development</option>
                    <option>Cold Forging Machine Support</option>
                    <option>Customized Tooling</option>
                    <option>Process Optimization</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Message</label>
                  <div className="relative">
                    <MessageSquare size={14} className="absolute left-3 top-3 text-gray-400" />
                    <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-[#800000] resize-none" placeholder="Describe your requirements..." />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white rounded-sm transition-all hover:opacity-90 hover:shadow-lg disabled:opacity-50"
                  style={{ background: 'linear-gradient(90deg, #600000, #800000)' }}
                >
                  <Calendar size={16} />
                  {submitting ? 'Submitting...' : 'Request Consultation'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
