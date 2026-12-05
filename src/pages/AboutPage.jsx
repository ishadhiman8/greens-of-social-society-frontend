import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  MapPin,
  Globe,
  Target,
  Eye,
  CheckCircle2,
  ArrowRight,
  FileText,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SectionHeader from '../components/SectionHeader';
import {
  ORG_INFO,
  MISSION_VISION,
  REGISTRATIONS,
  LEADERSHIP,
} from '../data/organization';

const OBJECTIVES = [
  'Promote accessible general education, computer literacy, and communication skills for learners across communities.',
  'Conduct public awareness programs on healthcare, disease prevention, HIV/AIDS, cancer, tuberculosis, diabetes, and drug de-addiction.',
  'Empower women through vocational and self-employment training in tailoring, embroidery, beauty & personal care, and home-based crafts.',
  'Encourage youth participation in sports, physical fitness, yoga, and constructive cultural expression.',
  'Foster environmental consciousness and pollution-prevention awareness across rural and urban neighbourhoods.',
  'Use cultural mediums including Nukkad Natak, visual arts, and performing arts to strengthen community unity and social awareness.',
];

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about GREENS OF SOCIAL SOCIETY, our mission, vision, All-India working area, leadership, and verified legal registration details."
      />

      {/* Page Hero */}
      <section className="brand-gradient py-6 text-white sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#83C900]">
              About Us
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              {ORG_INFO.name}
            </h1>
            <p className="mt- text-base leading-relaxed text-white/90 sm:text-lg">
              Dedicated to social development, community awareness, women&apos;s empowerment,
              vocational skill-building, and youth welfare across India.
            </p>
          </div>
        </div>
      </section>

      {/* Organization Introduction & Our Story */}
      <section className="bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Organization Introduction"
                title="Rooted in Community Service Across Rural & Urban India"
              />
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#24352B]/85 sm:text-base">
                <p>
                  <strong>{ORG_INFO.name}</strong> is a registered Indian non-governmental
                  organization headquartered at {ORG_INFO.address} With a mandate spanning{' '}
                  <strong>All India</strong>, the society works to strengthen grassroots
                  communities through education, preventive health awareness, vocational training,
                  sports, culture, and social welfare.
                </p>
                <h3 className="pt-2 font-display text-xl font-bold text-[#004D26]">
                  Our Story &amp; Public Mandate
                </h3>
                <p>
                  Operating as a society registered under Registration No.{' '}
                  <strong>04001</strong> (Renewal No. <strong>K-455</strong>) and listed on the
                  NITI Aayog NGO Darpan portal (<strong>UP/2018/0213496</strong>),{' '}
                  {ORG_INFO.name} focuses on practical, community-centered outreach in both rural
                  villages and urban settlements.
                </p>
                <p className="rounded-2xl border border-[#006B32]/15 bg-[#F4FAF3] p-4 text-xs leading-relaxed text-[#004D26] sm:text-sm">
                  <strong>Transparency Note:</strong> Only verified institutional records and
                  official registration details are published on this page. Detailed founding
                  chronology or historical timelines are not fabricated and will be added only upon
                  official documentation.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-3xl border border-[#006B32]/12 shadow-sm sm:col-span-2">
                  <img
                    src="/photos/community-gathering-hall.jpg"
                    alt="Community awareness gathering hosted by GREENS OF SOCIAL SOCIETY"
                    className="h-64 w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#006B32]/12 shadow-sm">
                  <img
                    src="/photos/civic-independence-event.jpg"
                    alt="Civic outreach program with local officials"
                    className="h-44 w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#006B32]/12 shadow-sm">
                  <img
                    src="/photos/women-embroidery-class.jpg"
                    alt="Women vocational skill session"
                    className="h-44 w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F4FAF3] py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6">
          <SectionHeader
            eyebrow="Mission & Vision"
            title="Guided by Purpose & Accountability"
            align="center"
          />
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#006B32]/15 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#006B32] text-white">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#004D26]">Mission</h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#24352B]/85">
                {MISSION_VISION.mission}
              </p>
            </div>
            <div className="rounded-3xl border border-[#006B32]/15 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#32A852] text-white">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#004D26]">Vision</h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#24352B]/85">
                {MISSION_VISION.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Objectives & Working Areas */}
      <section className="bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Core Mandate"
                title="Our Objectives"
                subtitle="Key priorities shaping our outreach across communities."
              />
              <ul className="mt-4 space-y-3">
                {OBJECTIVES.map((obj) => (
                  <li
                    key={obj}
                    className="flex items-start gap-3 rounded-2xl border border-[#006B32]/12 bg-[#F4FAF3]/70 p-2 text-sm leading-relaxed text-[#24352B]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#006B32]" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 pt-10">
              <div className="rounded-3xl border border-[#006B32]/15 bg-[#F4FAF3] p-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#006B32] shadow-xs">
                  <Globe className="h-4 w-6 text-[#F28C00]" />
                  <span>Our Working Areas</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-[#004D26]">
                  Working Area: {ORG_INFO.workingArea}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#24352B]/85">
                  While headquartered in Uttar Pradesh, GREENS OF SOCIAL SOCIETY is authorized to
                  conduct social welfare, skill development, and awareness initiatives across both
                  rural and urban regions throughout India.
                </p>

                <div className="mt-6 space-y-3 rounded-2xl bg-white p-5 ring-1 ring-[#006B32]/10">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F28C00]" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#006B32]">
                        Registered Office Address
                      </div>
                      <p className="mt-1 text-sm font-medium text-[#004D26]">
                        {ORG_INFO.address}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/activities"
                    className="inline-flex items-center gap-2 rounded-full bg-[#006B32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004D26]"
                  >
                    <span>Explore Our Activities</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[#006B32]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#004D26] transition hover:bg-[#F4FAF3]"
                  >
                    <span>Contact Office</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Leadership */}


      {/* Registration & Legal Information */}
      <section id="legal" className="bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Statutory Transparency"
            title="Registration & Legal Information"
            subtitle="All statutory identifiers listed below match the official documents supplied by GREENS OF SOCIAL SOCIETY."
            align="center"
          />

          <div className="mt-6 overflow-hidden rounded-3xl border border-[#006B32]/15 bg-white shadow-sm">
            <div className="flex items-center gap-2 bg-[#004D26] px-6 py-4 text-sm font-semibold text-white">
              <FileText className="h-4 w-4 text-[#83C900]" />
              <span>Official Registration Ledger</span>
            </div>
            <div className="divide-y divide-[#006B32]/10">
              {REGISTRATIONS.map((reg) => (
                <div
                  key={reg.label}
                  className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="font-semibold text-[#004D26]">{reg.label}</div>
                    <div className="text-xs text-[#24352B]/70">{reg.note}</div>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F4FAF3] px-4 py-1.5 font-mono text-sm font-bold text-[#006B32]">
                    <ShieldCheck className="h-4 w-4 text-[#32A852]" />
                    <span>{reg.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
