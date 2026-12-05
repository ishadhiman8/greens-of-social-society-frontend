import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, ArrowRight, Users, MapPin } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SectionHeader from '../components/SectionHeader';
import { ORG_INFO } from '../data/organization';
import { apiRequest, getMediaUrl } from '../lib/api';

const OPEN_TEAM_SLOTS = [
  {
    role: 'State & District Coordinators',
    description:
      'Space reserved for verified state and district office bearers across India once confirmed by organization records.',
  },
  {
    role: 'Vocational & Skill Instructors',
    description:
      'Space reserved for confirmed trainers leading tailoring, beauty care, computer literacy, sports, and cultural workshops.',
  },
  {
    role: 'Community Health & Outreach Volunteers',
    description:
      'Space reserved for active field volunteers supporting public awareness campaigns.',
  },
];

function getInitials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export default function TeamPage() {
  const [members, setMembers] = useState([]);
  const [loadedFromDb, setLoadedFromDb] = useState(false);

  useEffect(() => {
    let cancelled = false;
    apiRequest('/api/members')
      .then(({ ok, payload }) => {
        if (!cancelled && ok && Array.isArray(payload?.members)) {
          setMembers(payload.members);
          setLoadedFromDb(true);
        }
      })
      .catch(() => {
        // Backend/MongoDB may not be running in static preview
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <PageMeta
        title="Committee Members"
        description="Leadership and committee members of GREENS OF SOCIAL SOCIETY, led by Founder Chairman Jabir Ali Varis and Senior National Women Chairman Alshifa Bano."
      />

      {/* Hero */}
      <section className="brand-gradient py-6 text-white sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#83C900]">
              Leadership &amp; Committee
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Committee Members
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              Meet the verified leadership guiding {ORG_INFO.name} across education, healthcare
              awareness, women&apos;s empowerment, and social welfare initiatives.
            </p>
          </div>
        </div>
      </section>

      {/* Dynamic MongoDB Members or Reserved Slots */}
      <section className="bg-[#F4FAF3] py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Organization Directory"
            title="Committee Members"
            subtitle={
              loadedFromDb && members.length > 0
                ? 'Office bearers and committee members serving across national, central, and state areas.'
                : 'Dedicated space reserved for verified committee members, regional coordinators, instructors, and active volunteers as updated by the society.'
            }
            align="center"
          />

          {members.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <article
                  key={member._id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#006B32]/15 bg-white shadow-xs transition hover:shadow-md"
                >
                  <div className="h-72 w-full overflow-hidden bg-[#F4FAF3]">
                    {member.photoUrl ? (
                      <img
                        src={getMediaUrl(member.photoUrl)}
                        alt={member.name}
                        className="h-full w-full object-cover object-top"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#006B32] font-display text-4xl font-bold text-white">
                        {getInitials(member.name)}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl font-bold text-[#004D26]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#F28C00]">
                      {member.designation}
                    </p>
                    {member.location && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#24352B]/80">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#32A852]" />
                        <span>Area: {member.location}</span>
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {OPEN_TEAM_SLOTS.map((slot) => (
                <div
                  key={slot.role}
                  className="flex flex-col rounded-3xl border border-dashed border-[#006B32]/30 bg-white p-6 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4FAF3] text-[#006B32]">
                    <Users className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#004D26]">
                    {slot.role}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#24352B]/75">
                    {slot.description}
                  </p>
                  <span className="mt-4 inline-block self-center rounded-full bg-[#F4FAF3] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#006B32]">
                    Directory Slot Available
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact?subject=Volunteer%20%26%20Team%20Participation"
              className="inline-flex items-center gap-2 rounded-full bg-[#F28C00] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#d97d00]"
            >
              <UserPlus className="h-4 w-4" />
              <span>Apply to Volunteer or Collaborate</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
