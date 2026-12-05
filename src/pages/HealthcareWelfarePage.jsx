import { Link } from 'react-router-dom';
import {
  HeartPulse,
  ShieldAlert,
  Ribbon,
  Activity,
  Droplets,
  ShieldCheck,
  Ban,
  Users,
  Info,
  ArrowRight,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SectionHeader from '../components/SectionHeader';

const HEALTH_MODULES = [
  {
    title: 'Health Awareness',
    icon: HeartPulse,
    description:
      'General public sensitization on hygiene, nutrition, maternal & family well-being, and proactive health-seeking habits.',
  },
  {
    title: 'HIV/AIDS Awareness',
    icon: ShieldAlert,
    description:
      'Stigma-free community education covering prevention, accurate transmission facts, and the importance of timely testing.',
  },
  {
    title: 'Cancer Awareness',
    icon: Ribbon,
    description:
      'Informative sessions encouraging awareness of early warning signs, risk reduction, and timely medical consultation.',
  },
  {
    title: 'TB (Tuberculosis) Awareness',
    icon: Activity,
    description:
      'Community education on recognizing persistent symptoms early, infection prevention, and completing prescribed public-health care.',
  },
  {
    title: 'Diabetes Awareness',
    icon: Droplets,
    description:
      'Guidance on lifestyle risk factors, balanced nutrition, routine blood-sugar monitoring, and preventive daily habits.',
  },
  {
    title: 'Disease Prevention',
    icon: ShieldCheck,
    description:
      'Seasonal sanitation, clean-water practices, vector-borne disease prevention, and basic community hygiene education.',
  },
  {
    title: 'Drug De-addiction Awareness',
    icon: Ban,
    description:
      'Youth and family outreach highlighting the harms of substance abuse and encouraging healthy, addiction-free community life.',
  },
  {
    title: 'Community Health Programs',
    icon: Users,
    description:
      'Public awareness gatherings bringing families, local leaders, and volunteers together around preventive health literacy.',
  },
];

export default function HealthcareWelfarePage() {
  return (
    <>
      <PageMeta
        title="Healthcare & Social Welfare"
        description="Public health awareness, disease prevention, HIV/AIDS, Cancer, TB, Diabetes, and drug de-addiction awareness initiatives by GREENS OF SOCIAL SOCIETY."
      />

      {/* Hero */}
      <section className="brand-gradient py-6 text-white sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#83C900]">
                Preventive Education &amp; Outreach
              </span>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl sm:text-5xl lg:text-[3.15rem]">
                Healthcare Awareness &amp; Social Welfare
              </h1>
              <p className="mt-3 text-base leading-relaxed text-white/90 sm:text-lg">
                Building healthier communities through accessible public health literacy,
                preventive disease awareness, and anti-addiction community outreach.
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <Link
                  to="/contact?subject=Health%20Awareness%20Campaign%20Enquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F28C00] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d97d00]"
                >
                  <span>Collaborate on an Awareness Drive</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/20 bg-white p-2.5 shadow-xl">
                <img
                  src="/photos/preventive-health-awareness.jpg"
                  alt="Indian community health awareness session led by GREENS OF SOCIAL SOCIETY"
                  className="h-64 w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Scope Clarification */}
      <div className="border-b border-[#006B32]/15 bg-[#F4FAF3]">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-4 text-xs text-[#004D26] sm:px-6 lg:px-8 sm:text-sm">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#F28C00]" />
          <p>
            <strong>Scope Clarification:</strong> GREENS OF SOCIAL SOCIETY conducts health
            awareness, disease prevention, and community education initiatives. The organization
            does <strong>not</strong> operate a hospital, clinic, or provide clinical medical
            treatment. Citizens requiring medical care should consult qualified healthcare
            professionals or government health facilities.
          </p>
        </div>
      </div>

      {/* 8 Awareness Modules */}
      <section className="bg-white py-6 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Awareness Topics"
            title="Key Healthcare & Social Welfare Pillars"
            subtitle="Community education programs designed to share clear, preventive knowledge across rural and urban neighbourhoods."
          />

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HEALTH_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <article
                  key={mod.title}
                  className="flex flex-col rounded-3xl border border-[#006B32]/15 bg-[#F4FAF3]/55 p-4 shadow-2xs transition hover:-translate-y-1 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#006B32] text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#004D26]">
                    {mod.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#24352B]/80">
                    {mod.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Health Gathering Spotlight */}
      <section className="bg-[#F4FAF3] py-7 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#006B32]/15 bg-white p-2.5 shadow-sm">
                <img
                  src="/photos/community-awareness-1.jpg"
                  alt="Community members seated at a GREENS OF SOCIAL SOCIETY public awareness program"
                  className="h-72 w-full rounded-2xl object-cover sm:h-80"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Public Outreach"
                title="Bringing Awareness Directly to Communities"
                subtitle="By hosting open community gatherings, dialogue sessions, and Nukkad Natak campaigns, we strive to make essential health and anti-addiction information easy to understand for every household."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/activities#environment"
                  className="inline-flex items-center gap-2 rounded-full bg-[#006B32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#004D26]"
                >
                  <span>See Social Awareness Initiatives</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#006B32]/25 bg-white px-6 py-3 text-sm font-semibold text-[#004D26] transition hover:bg-[#F4FAF3]"
                >
                  <span>Request Awareness Camp Info</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
