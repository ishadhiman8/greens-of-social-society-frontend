import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  Info,
  Globe,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SectionHeader from '../components/SectionHeader';
import { ORG_INFO } from '../data/organization';
import { apiRequest } from '../lib/api';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!/^[0-9+\-\s()]{7,18}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid 10-digit or international phone number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please enter a clear subject.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error' | 'unavailable', message }
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const presetSubject = searchParams.get('subject');
    if (presetSubject) {
      setForm((prev) => ({ ...prev, subject: presetSubject }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildMailtoUrl = () => {
    const body = [
      `Full Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      '',
      form.message,
    ].join('\n');
    return `mailto:${ORG_INFO.email}?subject=${encodeURIComponent(
      form.subject || 'Website Enquiry'
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyEnquiry = async () => {
    const summary = `To: ${ORG_INFO.email}\nSubject: ${form.subject}\nName: ${form.fullName}\nPhone: ${form.phone}\nEmail: ${form.email}\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const { ok, status: httpStatus, payload } = await apiRequest('/api/contact', {
        method: 'POST',
        body: form,
      });

      if (ok && payload?.ok) {
        setStatus({
          type: 'success',
          message: `${payload.message}${payload.enquiryId ? ` Reference ID: ${payload.enquiryId}` : ''
            }`,
        });
        setForm(INITIAL_FORM);
        setErrors({});
      } else if (payload?.code === 'VALIDATION_ERROR' && payload.errors) {
        setErrors(payload.errors);
        setStatus({
          type: 'error',
          message: payload.message || 'Please check the highlighted form fields.',
        });
      } else if (httpStatus === 503 || payload?.code === 'DB_UNAVAILABLE') {
        setStatus({
          type: 'unavailable',
          message:
            payload?.message ||
            'MongoDB is currently unavailable. Please send your enquiry via your email client or call 7982050673.',
        });
      } else {
        setStatus({
          type: 'unavailable',
          message:
            payload?.message ||
            'Could not reach the backend API. You can send this enquiry directly via your email app or call 7982050673.',
        });
      }
    } catch {
      setStatus({
        type: 'unavailable',
        message:
          'Backend server is currently unreachable. Please use the direct email button below or call 7982050673.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Contact GREENS OF SOCIAL SOCIETY in Karchala, Lehrapur, District Auraiya, Uttar Pradesh. Phone: 7982050673, Email: ngogreenofsocialsociety1@gmail.com."
      />

      {/* Hero */}
      <section className="brand-gradient py-7 text-white sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#83C900]">
              Connect With Us
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              Reach out to {ORG_INFO.name} for training program enquiries, volunteer participation,
              community awareness collaborations, or CSR partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="bg-[#F4FAF3] py-9">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-[#006B32]/15 bg-white p-6 shadow-xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#006B32] text-white">
                <MapPin className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#004D26]">
                Registered Office
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#24352B]/85">
                {ORG_INFO.name}
                <br />
                {ORG_INFO.address}
              </p>
            </div>

            <div className="rounded-3xl border border-[#006B32]/15 bg-white p-6 shadow-xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#32A852] text-white">
                <Phone className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#004D26]">
                Phone (Click to Call)
              </h2>
              <a
                href={ORG_INFO.phoneHref}
                className="mt-2 inline-block font-display text-xl font-bold text-[#006B32] transition hover:text-[#F28C00]"
              >
                {ORG_INFO.phone}
              </a>
              <p className="mt-1 text-xs text-[#24352B]/70">
                Direct office contact for program &amp; outreach enquiries
              </p>
            </div>

            <div className="rounded-3xl border border-[#006B32]/15 bg-white p-6 shadow-xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F28C00] text-white">
                <Mail className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#004D26]">
                Official Email
              </h2>
              <a
                href={ORG_INFO.emailHref}
                className="mt-2 inline-block break-all text-sm font-bold text-[#006B32] underline-offset-2 hover:text-[#F28C00] hover:underline sm:text-base"
              >
                {ORG_INFO.email}
              </a>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#004D26]">
                <Globe className="h-3.5 w-3.5 shrink-0 text-[#F28C00]" />
                <a
                  href={ORG_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F28C00] hover:underline"
                >
                  {ORG_INFO.domain}
                </a>
              </p>
              <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-[#24352B]/70">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F28C00]" />
                <span>{ORG_INFO.posterEmailNote}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form + Verified Google Map */}
      <section className="bg-white py-5 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Contact Form */}
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Send a Message"
                title="Write to Our Coordination Desk"
                subtitle="Submissions are validated and stored directly in our database for admin review."
              />

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-[#004D26]">
                    Full Name <span className="text-[#F28C00]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${errors.fullName
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-[#006B32]/20 focus:border-[#006B32] focus:ring-[#32A852]/25'
                      }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-[#004D26]">
                      Phone Number <span className="text-[#F28C00]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. 9876543210"
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${errors.phone
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-[#006B32]/20 focus:border-[#006B32] focus:ring-[#32A852]/25'
                        }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[#004D26]">
                      Email Address <span className="text-[#F28C00]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${errors.email
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-[#006B32]/20 focus:border-[#006B32] focus:ring-[#32A852]/25'
                        }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-[#004D26]">
                    Subject <span className="text-[#F28C00]">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="e.g. Program Enquiry / Volunteer / Support"
                    className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${errors.subject
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-[#006B32]/20 focus:border-[#006B32] focus:ring-[#32A852]/25'
                      }`}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-[#004D26]">
                    Message <span className="text-[#F28C00]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your enquiry or message..."
                    className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${errors.message
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-[#006B32]/20 focus:border-[#006B32] focus:ring-[#32A852]/25'
                      }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                {status?.type === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-2xl border border-[#32A852]/40 bg-[#F4FAF3] p-4 text-sm text-[#004D26]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#32A852]" />
                    <p>{status.message}</p>
                  </div>
                )}

                {status?.type === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-800"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    <p>{status.message}</p>
                  </div>
                )}

                {status?.type === 'unavailable' && (
                  <div
                    role="alert"
                    className="space-y-3 rounded-2xl border border-[#F28C00]/40 bg-amber-50/70 p-4 text-sm text-[#24352B]"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F28C00]" />
                      <p className="leading-relaxed">{status.message}</p>
                    </div>
                    <div className="flex flex-wrap gap-2.5 pl-7">
                      <a
                        href={buildMailtoUrl()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#006B32] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#004D26]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send via Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEnquiry}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#006B32]/25 bg-white px-4 py-2 text-xs font-semibold text-[#004D26] transition hover:bg-[#F4FAF3] cursor-pointer"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? 'Copied Details' : 'Copy Enquiry Text'}</span>
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#006B32] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#004D26] disabled:opacity-60 sm:w-auto cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                </button>
              </form>
            </div>

            {/* Verified Location Map */}
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Location Map"
                title="Karchala, Lehrapur, Auraiya (UP)"
                subtitle="Verified coordinates for Karchala (Bidhuna Tehsil, Auraiya District, PIN 206246): 26.6634° N, 79.7028° E."
              />

              <div className="mt-7 overflow-hidden rounded-3xl border border-[#006B32]/15 bg-[#F4FAF3] p-2 shadow-sm">
                <iframe
                  title="GREENS OF SOCIAL SOCIETY Location — Karchala, Lehrapur, Auraiya, Uttar Pradesh 206246"
                  src={`https://maps.google.com/maps?q=${ORG_INFO.mapCoords.lat},${ORG_INFO.mapCoords.lng}&z=13&output=embed`}
                  className="h-80 w-full rounded-2xl border-0 sm:h-96"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-xs">
                  <span className="font-medium text-[#24352B]">
                    {ORG_INFO.mapCoords.label}
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${ORG_INFO.mapCoords.lat},${ORG_INFO.mapCoords.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#006B32] hover:text-[#F28C00]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[#006B32]/12 bg-[#F4FAF3] p-4 text-xs leading-relaxed text-[#004D26]">
                <strong>Note:</strong> The map pin marks Karchala village under the Lehrapur
                (206246) postal area in District Auraiya, Uttar Pradesh. Please call{' '}
                <a href={ORG_INFO.phoneHref} className="font-semibold underline">
                  {ORG_INFO.phone}
                </a>{' '}
                for exact landmark directions when visiting the office.
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
