import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, AlertCircle, Send } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { OfficeMap } from '../components/OfficeMap';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const { settings, services, submitEnquiry } = useCms();
  const [searchParams] = useSearchParams();

  const prefilledService = searchParams.get('service') || '';
  const prefilledSubject = searchParams.get('subject') || (prefilledService ? `Enquiry: ${prefilledService}` : '');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(prefilledSubject);
  const [serviceInterest, setServiceInterest] = useState(prefilledService);
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (prefilledService) {
      setServiceInterest(prefilledService);
      setSubject(`Enquiry: ${prefilledService}`);
    }
  }, [prefilledService]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your full name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (phone.trim().length < 5) next.phone = 'Please enter a valid telephone or WhatsApp number.';
    if (subject.trim().length < 2) next.subject = 'Please enter a subject for your enquiry.';
    if (message.trim().length < 10) next.message = 'Please enter a message of at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitted(false);
    if (!validate()) return;

    setSubmitting(true);
    try {
      await submitEnquiry({
        fullName,
        email,
        phone,
        subject,
        serviceInterest,
        message,
      });
      setSubmitted(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setServiceInterest('');
      setMessage('');
      setErrors({});
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Could not submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const cleanWhatsapp = (settings.whatsappNumber || '').replace(/[^0-9]/g, '');
  const whatsappUrl = cleanWhatsapp
    ? `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent('Hello Ebenezer Investments, I would like to request information.')}`
    : '';

  return (
    <>
      <SeoHead
        title={`Contact Us | ${settings.businessName}`}
        description="Contact Ebenezer Investments in Area 6, Lilongwe, Malawi for screen printing, embroidery, skills training, entrepreneurship support, and product supply enquiries."
      />

      <section className="bg-[#0B1D3A] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#C59B27] mb-3">
            Contact Us
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl text-balance">
            Connect With Our Lilongwe Office
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Submit a service enquiry, request a corporate branding or supply quotation, or reach us directly via telephone, email, or WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10">
              <h2 className="font-display text-2xl font-bold text-[#0B1D3A] mb-2">Send an Enquiry</h2>
              <p className="text-sm text-slate-600 mb-6">
                All fields marked with an asterisk are required. Our team responds from Area 6, Lilongwe.
              </p>

              {submitted && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold">Enquiry received</p>
                    <p className="text-xs text-emerald-800 mt-0.5">
                      Thank you for contacting Ebenezer Investments. Your enquiry has been recorded for our team to review.
                    </p>
                  </div>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm">{submitError}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Chisomo Banda"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B1D3A] focus:ring-2 focus:ring-[#C59B27]/30"
                      required
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.mw"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B1D3A] focus:ring-2 focus:ring-[#C59B27]/30"
                      required
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+265 ..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B1D3A] focus:ring-2 focus:ring-[#C59B27]/30"
                      required
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="serviceInterest" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Service of Interest
                    </label>
                    <select
                      id="serviceInterest"
                      value={serviceInterest}
                      onChange={(e) => setServiceInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0B1D3A] focus:ring-2 focus:ring-[#C59B27]/30"
                    >
                      <option value="">General Enquiry</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Screen printing quotation, training inquiry, etc."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B1D3A] focus:ring-2 focus:ring-[#C59B27]/30"
                    required
                  />
                  {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about your requirements, quantities, or preferred schedule..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B1D3A] focus:ring-2 focus:ring-[#C59B27]/30"
                    required
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0B1D3A] hover:bg-[#132C54] disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
                </button>
              </form>
            </div>

            {/* Direct Contact Channels + Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-xl font-bold text-[#0B1D3A]">Direct Contact Details</h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0B1D3A]">Office Location</p>
                      <p className="text-slate-600 mt-0.5">{settings.officeAddress}</p>
                    </div>
                  </div>

                  {settings.contactEmail && (
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#0B1D3A]">Email</p>
                        <a
                          href={`mailto:${settings.contactEmail}`}
                          className="text-slate-600 hover:text-[#0B1D3A] underline decoration-slate-300 mt-0.5 inline-block"
                        >
                          {settings.contactEmail}
                        </a>
                      </div>
                    </div>
                  )}

                  {settings.contactPhone && (
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#0B1D3A]">Telephone</p>
                        <a
                          href={`tel:${settings.contactPhone.replace(/[^+\d]/g, '')}`}
                          className="text-slate-600 hover:text-[#0B1D3A] tabular-nums mt-0.5 inline-block"
                        >
                          {settings.contactPhone}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {whatsappUrl && (
                  <div className="pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </div>
                )}
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h2 className="font-display text-lg font-bold text-[#0B1D3A] mb-3">
                  Area 6, Lilongwe Map
                </h2>
                <OfficeMap
                  lat={settings.mapLat}
                  lng={settings.mapLng}
                  zoom={settings.mapZoom}
                  label={settings.mapLabel}
                  address={settings.officeAddress}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
