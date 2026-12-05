import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Award } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SectionHeader from '../components/SectionHeader';
import { LEADERSHIP, ORG_INFO, REGISTRATIONS } from '../data/organization';
import { apiRequest, getMediaUrl } from '../lib/api';

function getInitials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function ManagementPage() {
  const [leaders, setLeaders] = useState(LEADERSHIP);

  useEffect(() => {
    let cancelled = false;
    apiRequest('/api/management')
      .then(({ ok, payload }) => {
        if (!cancelled && ok && Array.isArray(payload?.items)) {
          setLeaders(payload.items);
        }
      })
      .catch(() => {
        // Fallback to static LEADERSHIP when backend/MongoDB is unavailable
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <PageMeta
        title="Management"
        description="Executive Leadership and Governance of GREENS OF SOCIAL SOCIETY, guiding community welfare, skill development, and statutory compliance."
      />

      {/* Hero */}
      <section className="brand-gradient py-8 text-white sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#83C900]">
              Governance &amp; Leadership
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Management
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              Executive leadership and statutory governance guiding{' '}
              {ORG_INFO.name} with accountability, transparency, and grassroots commitment.
            </p>
          </div>
        </div>
      </section>

      {/* Executive Leadership */}
      <section className="bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Executive Leadership"
            title="Office Bearers &amp; Founders"
            subtitle="Verified leadership guiding our national and regional social welfare programs."
            align="center"
          />

          <div className="mx-auto mt-8 grid max-w-5xl gap-8 md:grid-cols-2">
            {leaders.map((leader) => {
              const photoSrc = getMediaUrl(leader.photoUrl ?? leader.photo);
              return (
                <article
                  key={leader._id || leader.id || leader.name}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#006B32]/15 bg-[#F4FAF3]/70 shadow-sm transition hover:shadow-md"
                >
                  <div className="relative h-72 overflow-hidden bg-gradient-to-br from-[#004D26] to-[#006B32]">
                    {photoSrc ? (
                      <img
                        src={photoSrc}
                        alt={`${leader.name} — ${leader.designation}`}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center p-6 text-center text-white">
                        <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/15 font-display text-4xl font-bold text-white ring-2 ring-white/30">
                          {leader.initials || getInitials(leader.name)}
                        </div>
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#004D26] shadow-xs">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#32A852]" />
                      <span>{leader.badge || 'Executive Leadership'}</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-2xl font-bold text-[#004D26]">
                      {leader.name}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-[#F28C00]">
                      {leader.designation}
                    </p>
                    {leader.bio && (
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#24352B]/85">
                        {leader.bio}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/team"
              className="inline-flex items-center gap-2 rounded-full bg-[#006B32] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#004D26]"
            >
              <span>View Members Directory</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#006B32]/25 bg-white px-6 py-3 text-sm font-semibold text-[#004D26] transition hover:bg-[#F4FAF3]"
            >
              <span>Contact Management Desk</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Governance & Registrations Strip */}
      <section className="bg-[#F4FAF3] py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#006B32]/15 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#F28C00]" />
                <h2 className="font-display text-xl font-bold text-[#004D26]">
                  Statutory Registrations &amp; Compliance
                </h2>
              </div>
              <span className="text-xs font-medium text-[#006B32]">
                Working Area: {ORG_INFO.workingArea}
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {REGISTRATIONS.slice(0, 4).map((reg) => (
                <div
                  key={reg.label}
                  className="rounded-2xl border border-[#006B32]/10 bg-[#F4FAF3]/60 p-3.5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#24352B]/60">
                    {reg.label}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[#004D26]">
                    {reg.value}
                  </p>
                  <p className="text-[11px] text-[#32A852]">{reg.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
