import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldCheck, Globe } from 'lucide-react';
import { ORG_INFO, REGISTRATIONS } from '../data/organization';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#004D26] text-white">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-2">
            <Link to="/" className="inline-flex items-center gap-3 rounded-xl bg-white p-1 shadow-sm">
              <img
                src="/logo.png"
                alt="GREENS OF SOCIAL SOCIETY logo"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <h3 className="font-display text-lg font-bold tracking-wide text-white">
              {ORG_INFO.name}
            </h3>
            <p className="text-sm leading-relaxed text-white/80">
              An Indian non-governmental organization dedicated to education, healthcare awareness,
              vocational skill development, women&apos;s empowerment, sports, culture, and community
              welfare.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#83C900]">
              <Globe className="h-3.5 w-3.5" />
              <span>Working Area: {ORG_INFO.workingArea}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#83C900]">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-2.5 text-sm text-white/85">
              <li>
                <Link to="/" className="transition hover:text-[#F28C00]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-[#F28C00]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/our-areas/regional-area" className="transition hover:text-[#F28C00]">
                  Our Areas
                </Link>
              </li>
              <li>
                <Link to="/management" className="transition hover:text-[#F28C00]">
                  Management
                </Link>
              </li>
              <li>
                <Link to="/team" className="transition hover:text-[#F28C00]">
                  Member
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-[#F28C00]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#F28C00]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/admin" className="transition hover:text-[#F28C00]">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Activities */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#83C900]">
              Our Activities
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-white/85">
              <li>
                <Link to="/healthcare-welfare" className="transition hover:text-[#F28C00]">
                  Healthcare &amp; Social Welfare
                </Link>
              </li>
              <li>
                <Link to="/women-empowerment" className="transition hover:text-[#F28C00]">
                  Women&apos;s Empowerment
                </Link>
              </li>
              <li>
                <Link to="/activities#education" className="transition hover:text-[#F28C00]">
                  Education &amp; Skill Development
                </Link>
              </li>
              <li>
                <Link to="/activities#sports" className="transition hover:text-[#F28C00]">
                  Sports &amp; Fitness
                </Link>
              </li>
              <li>
                <Link to="/activities#culture" className="transition hover:text-[#F28C00]">
                  Culture &amp; Arts
                </Link>
              </li>
              <li>
                <Link to="/activities#environment" className="transition hover:text-[#F28C00]">
                  Environment &amp; Social Awareness
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#83C900]">
              Contact Details
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C00]" />
                <span>{ORG_INFO.address}</span>
              </li>
              <li>
                <a
                  href={ORG_INFO.phoneHref}
                  className="flex items-center gap-2.5 transition hover:text-[#83C900]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#F28C00]" />
                  <span>{ORG_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={ORG_INFO.emailHref}
                  className="flex items-center gap-2.5 break-all transition hover:text-[#83C900]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#F28C00]" />
                  <span>{ORG_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={ORG_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition hover:text-[#83C900]"
                >
                  <Globe className="h-4 w-4 shrink-0 text-[#F28C00]" />
                  <span>{ORG_INFO.domain}</span>
                </a>
              </li>
            </ul>
            <p className="mt-4 rounded-lg bg-white/10 p-2.5 text-[11px] leading-relaxed text-white/75">
              Note: Official social media links are omitted until verified URLs are provided.
            </p>
          </div>
        </div>

        {/* Registration strip */}
        <div className="mt-12 rounded-2xl border border-white/15 bg-[#006B32]/50 p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#83C900]">
            <ShieldCheck className="h-4 w-4" />
            <span>Verified Registration &amp; Compliance Credentials</span>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
            {REGISTRATIONS.map((reg) => (
              <div key={reg.label} className="rounded-lg bg-white/10 px-3 py-2">
                <div className="text-[11px] text-white/70">{reg.label}</div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-white">
                  {reg.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-5 text-xs text-white/75 sm:flex-row">
          <p>
            &copy; {currentYear} {ORG_INFO.name}. All rights reserved.
          </p>
          <p>
            Karchala, Lehrapur, District Auraiya, Uttar Pradesh &ndash; 206246, India.
          </p>
        </div>
      </div>
    </footer>
  );
}
