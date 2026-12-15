import { Link } from 'react-router-dom';
import { X, ShieldCheck, Phone, Globe, ArrowRight, HeartHandshake } from 'lucide-react';
import { ORG_INFO, REGISTRATIONS } from '../data/organization';

export default function SupportModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#004D26]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="brand-gradient px-6 py-5 text-white">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                <HeartHandshake className="h-6 w-6 text-[#F28C00]" />
              </div>
              <div>
                <h2 id="support-modal-title" className="font-display text-xl font-bold">
                  Support {ORG_INFO.name}
                </h2>
                <p className="text-xs text-white/85">
                  Transparent registration credentials for CSR, 80G &amp; community support
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-white/15 p-1.5 text-white transition hover:bg-white/25 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="space-y-5 p-6">
          <p className="text-sm leading-relaxed text-[#24352B]">
            Thank you for your interest in supporting community education, healthcare awareness,
            women&apos;s skill development, and social welfare initiatives. Because verified bank or
            payment gateway details are not published directly on this site, please connect with our
            office directly for official contribution or CSR partnership documentation.
          </p>

          <div className="rounded-2xl border border-[#006B32]/15 bg-[#F4FAF3] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#006B32]">
              <ShieldCheck className="h-4 w-4" />
              <span>Verified Organization Registrations</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
              {REGISTRATIONS.slice(2).map((reg) => (
                <div key={reg.label} className="rounded-lg bg-white px-3 py-2 ring-1 ring-[#006B32]/10">
                  <div className="text-[#24352B]/70">{reg.label}</div>
                  <div className="font-mono font-semibold text-[#004D26]">{reg.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={ORG_INFO.phoneHref}
              className="flex items-center gap-3 rounded-xl border border-[#006B32]/15 p-3 text-sm font-medium text-[#004D26] transition hover:bg-[#F4FAF3]"
            >
              <Phone className="h-4 w-4 text-[#F28C00]" />
              <span>Call {ORG_INFO.phone}</span>
            </a>
            <a
              href={ORG_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-[#006B32]/15 p-3 text-sm font-medium text-[#004D26] transition hover:bg-[#F4FAF3]"
            >
              <Globe className="h-4 w-4 text-[#F28C00]" />
              <span className="truncate">{ORG_INFO.domain}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 text-sm font-medium text-[#24352B] transition hover:bg-[#F4FAF3] cursor-pointer"
            >
              Close
            </button>
            <Link
              to="/contact?subject=Support%20%26%20Donation%20Enquiry"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full bg-[#006B32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004D26]"
            >
              <span>Send Support Enquiry</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
