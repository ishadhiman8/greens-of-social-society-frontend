import { Link } from 'react-router-dom';
import {
  ArrowRight,
  HeartPulse,
  Sparkles,
  GraduationCap,
  Users,
  Trophy,
  Leaf,
  Palette,
  ShieldCheck,
  Target,
  Eye,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SectionHeader from '../components/SectionHeader';
import ProgramIllustration from '../components/ProgramIllustration';
import {
  ORG_INFO,
  MISSION_VISION,
  FOCUS_AREAS,
  LEADERSHIP,
  REGISTRATIONS,
} from '../data/organization';

const ICON_MAP = {
  HeartPulse,
  Sparkles,
  GraduationCap,
  Users,
  Trophy,
  Leaf,
  Palette,
};

const WHO_WE_ARE_HIGHLIGHTS = [
  'Social Welfare',
  'Healthcare Awareness',
  'Education',
  "Women's Empowerment",
  'Youth Development',
  'Sports & Culture',
];

const FEATURED_PROGRAMS = [
  {
    title: "Women's Tailoring, Embroidery & Handicrafts",
    category: 'Vocational Training',
    description:
      'Practical stitching, tailoring, embroidery, and knitting skill tracks fostering women’s self-reliance.',
    photo: '/photos/women-embroidery-class.jpg',
    to: '/programs#vocational',
  },
  {
    title: 'Beauty & Personal Care Training',
    category: 'Beauty & Personal Care',
    description:
      'Skill development in beauty parlour, mehndi, hair styling, makeup, and handcrafted jewellery.',
    photo: '/photos/women-certificate-cohort.jpg',
    to: '/programs#beauty',
  },
  {
    title: 'Community Health & Disease Prevention Awareness',
    category: 'Healthcare & Awareness',
    description:
      'Public awareness sessions on HIV/AIDS, cancer, tuberculosis, diabetes, and preventive well-being.',
    photo: '/photos/community-awareness-1.jpg',
    to: '/healthcare-welfare',
  },
  {
    title: 'Computer Literacy & Enterprise Skills',
    category: 'Education & Skill Development',
    description:
      'Computer training, spoken courses, food preservation, and cottage-product making skills.',
    photo: '/photos/computer-literacy-training.jpg',
    to: '/programs#vocational',
  },
  {
    title: 'Sports, Gym & Yoga Training',
    category: 'Sports & Fitness',
    description:
      'Football, badminton, cricket, gym conditioning, yoga practice, and community tournaments.',
    illustration: 'sports',
    photo: '/photos/sports-trophy-felicitation.jpg',
    to: '/programs#sports',
  },
  {
    title: 'Culture, Acting & Nukkad Natak',
    category: 'Culture & Arts',
    description:
      'Dance, painting, modelling, Hindi & Bhojpuri film acting courses, and social-theme street theatre.',
    photo: '/photos/ngo-stage-banner.jpg',
    to: '/programs#cultural',
  },
];

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="Home"
        description="GREENS OF SOCIAL SOCIETY is an Indian NGO committed to education, healthcare awareness, skill development, women's empowerment, sports, and community welfare across India."
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#004D26] text-white">
        {/* Background photography + subtle logo-inspired green gradient */}
        <div className="absolute inset-0">
          <img
            src="/photos/community-awareness-1.jpg"
            alt="Community members participating in a GREENS OF SOCIAL SOCIETY awareness gathering"
            className="h-full w-full object-cover object-center opacity-30"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(120deg, rgba(0,77,38,0.95) 0%, rgba(0,107,50,0.88) 55%, rgba(50,168,82,0.72) 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-2 py-8 sm:px-3 sm:py-10 lg:px-6 lg:py-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#83C900] backdrop-blur-sm">
                <ShieldCheck className="h-4 w-4 text-[#F28C00]" />
                <span>Registered Indian NGO &bull; Working Area: {ORG_INFO.workingArea}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.15rem]">
                Building a Healthy, Empowered &amp; Prosperous Society
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                Greens of Social Society is committed to social development through education,
                healthcare awareness, skill development, women&apos;s empowerment, sports and
                community welfare.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  to="/activities"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F28C00] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#d97d00]"
                >
                  <span>Explore Our Work</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact?subject=Join%20Our%20Mission%20%E2%80%93%20Volunteer%20Enquiry"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#004D26]"
                >
                  <span>Join Our Mission</span>
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
                  <div className="text-[11px] uppercase tracking-wider text-[#83C900]">
                    Headquarters
                  </div>
                  <div className="mt-1 text-xs font-medium text-white">
                    Auraiya, Uttar Pradesh
                  </div>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
                  <div className="text-[11px] uppercase tracking-wider text-[#83C900]">
                    Tax Exemption
                  </div>
                  <div className="mt-1 text-xs font-medium text-white">
                    12A &amp; 80G Registered
                  </div>
                </div>
                <div className="col-span-2 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm sm:col-span-1">
                  <div className="text-[11px] uppercase tracking-wider text-[#83C900]">
                    Darpan &amp; CSR
                  </div>
                  <div className="mt-1 text-xs font-medium text-white">
                    UP/2018/0213496 &bull; CSR00091400
                  </div>
                </div>
              </div>
            </div>

            {/* Right visual card with prominent NGO logo + real community showcase */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md rounded-3xl border border-white/20 bg-white p-6 text-[#24352B] shadow-2xl">
                <div className="flex flex-col items-center rounded-2xl bg-[#F4FAF3] p-5 text-center ring-1 ring-[#006B32]/10">
                  <img
                    src="/logo.png"
                    alt="GREENS OF SOCIAL SOCIETY official emblem"
                    className="h-28 w-auto object-contain sm:h-32"
                  />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-[#006B32]">
                    {ORG_INFO.name}
                  </p>
                </div>

                <div className="mt-4 overflow-hidden rounded-2xl">
                  <img
                    src="/photos/community-gathering-hall.jpg"
                    alt="Community awareness convention organized by GREENS OF SOCIAL SOCIETY"
                    className="h-44 w-full object-cover"
                    loading="eager"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 text-xs text-[#24352B]/80">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#004D26]">
                    <MapPin className="h-3.5 w-3.5 text-[#F28C00]" />
                    Karchala, Lehrapur, Auraiya (UP)
                  </span>
                  <Link
                    to="/about"
                    className="font-semibold text-[#006B32] hover:text-[#F28C00]"
                  >
                    Credentials &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-8 sm:py-6 bg-white">
        <div className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6">
          <div className="grid items-center gap-9 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl bg-[#F4FAF3] shadow-md ring-1  ring-[#006B32]/10">
                <img
                  src="/photos/ngo-stage-banner.jpg"
                  alt="GREENS OF SOCIAL SOCIETY leadership and community members on stage"
                  className="h-80 w-full rounded-2xl object-cover sm:h-96"
                  loading="lazy"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white px-3 py-3 text-xs">
                  <span className="font-semibold text-[#004D26]">
                    Grassroots Community Outreach &amp; Development
                  </span>
                  <span className="rounded-full bg-[#F4FAF3] px-3 py-1 font-medium text-[#006B32]">
                    Reg. No. 04001
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6  text-justify">
              <SectionHeader
                eyebrow="About Our Organization"
                title="Who We Are"
                subtitle="GREENS OF SOCIAL SOCIETY is a registered Indian non-governmental organization dedicated to inclusive social development and grassroots community empowerment across rural and urban India."
              />

              <p className=" text-sm leading-relaxed text-[#24352B]/85 sm:text-base">
                Headquartered in Karchala, Lehrapur (District Auraiya, Uttar Pradesh) with an
                All-India working area, the society brings together community educators, skill
                trainers, volunteers, and social workers to foster dignity, self-reliance, and
                preventive awareness.
              </p>

              <div className="mt-1 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {WHO_WE_ARE_HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-[#006B32]/15 bg-[#F4FAF3] px-3 py-2.5 text-xs font-semibold text-[#004D26] sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#32A852]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#006B32] px-3 py-1 text-sm font-semibold text-white transition hover:bg-[#004D26]"
                >
                  <span>Read About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 rounded-full border border-[#006B32]/25 px-6 py-3 text-sm font-semibold text-[#004D26] transition hover:bg-[#F4FAF3]"
                >
                  <span>View Photo Gallery</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}


      {/* KEY FOCUS AREAS */}
      <section className="bg-white py-3 sm:py-5">
        <div className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Core Pillars"
              title="Our Key Focus Areas"
              subtitle="Seven interconnected areas of social welfare, skill development, and community awareness."
            />
            <Link
              to="/activities"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#006B32] hover:text-[#F28C00]"
            >
              <span>All Activities</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {FOCUS_AREAS.map((area) => {
              const Icon = ICON_MAP[area.iconName] || Leaf;
              return (
                <article
                  key={area.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#006B32]/12 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-44 overflow-hidden bg-[#F4FAF3]">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#006B32] shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-3">
                    <h3 className="font-display text-lg font-bold text-[#004D26]">
                      {area.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#24352B]/80">
                      {area.description}
                    </p>
                    <Link
                      to={area.to}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#006B32] transition group-hover:text-[#F28C00]"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROGRAMS & ACTIVITIES PREVIEW */}
      <section className="bg-[#F4FAF3] py-3 sm:py-6">
        <div className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Training & Outreach"
              title="Programs & Activities Preview"
              subtitle="Explore vocational, personal care, sports, cultural, and community awareness programs listed by the society. Enquire directly to confirm upcoming batches and locations."
            />
            <Link
              to="/programs"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#006B32] px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004D26]"
            >
              <span>Browse All Programs</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-3 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PROGRAMS.map((item) => (
              <div
                key={item.title}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#006B32]/12 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="h-48 overflow-hidden">
                  {item.photo ? (
                    <img
                      src={item.photo}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <ProgramIllustration type={item.illustration} className="h-full w-full" />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-3">
                  <span className="inline-block self-start rounded-full bg-[#F4FAF3] px-3 py-1 text-xs font-semibold text-[#006B32]">
                    {item.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#004D26]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#24352B]/80">
                    {item.description}
                  </p>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP PREVIEW */}
      <section className="bg-white py-3 sm:py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Guiding Leadership"
            title="Leadership Preview"
            subtitle="Meet the leadership guiding GREENS OF SOCIAL SOCIETY’s mission across India."
            align="center"
          />

          <div className="mx-auto mt-5 grid max-w-4xl gap-8 md:grid-cols-2">
            {LEADERSHIP.map((leader) => (
              <article
                key={leader.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#006B32]/15 bg-[#F4FAF3]/70 p-6 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  {leader.photo ? (
                    <img
                      src={leader.photo}
                      alt={`${leader.name} — ${leader.designation}`}
                      className="h-20 w-20 rounded-2xl object-cover object-top ring-2 ring-[#006B32]/20"
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#006B32] font-display text-2xl font-bold text-white ring-2 ring-[#32A852]/30"
                      aria-label={`${leader.name} initials`}
                    >
                      {leader.initials}
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#004D26]">
                      {leader.name}
                    </h3>
                    <p className="text-sm font-semibold text-[#F28C00]">{leader.designation}</p>
                    {!leader.photoVerified && (
                      <p className="mt-1 text-[11px] text-[#24352B]/65">
                        Official portrait pending confirmation
                      </p>
                    )}
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#24352B]/85">{leader.bio}</p>
              </article>
            ))}
          </div>

          <div className="mt-5  text-center">
            <Link
              to="/team"
              className="inline-flex items-center gap-2 rounded-full border border-[#006B32]/25 px-6 py-2.5 text-sm font-semibold text-[#004D26] transition hover:bg-[#F4FAF3]"
            >
              <span>View Full Team Page</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* VERIFIED REGISTRATION STRIP */}
      <section className="border-y border-[#006B32]/10 bg-[#F4FAF3] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#006B32]">
                Credibility &amp; Transparency
              </p>
              <h3 className="font-display text-lg font-bold text-[#004D26]">
                Official Registrations &amp; Statutory Credentials
              </h3>
            </div>
            <Link
              to="/about#legal"
              className="text-sm font-semibold text-[#006B32] hover:text-[#F28C00]"
            >
              Full Legal Details &rarr;
            </Link>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
            {REGISTRATIONS.map((reg) => (
              <div
                key={reg.label}
                className="rounded-2xl border border-[#006B32]/12 bg-white px-3.5 py-3"
              >
                <div className="text-[11px] font-medium text-[#24352B]/65">{reg.label}</div>
                <div className="mt-0.5 font-mono text-xs font-bold text-[#004D26]">
                  {reg.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="brand-gradient py-8 text-white sm:py-9">
        <div className="mx-auto max-w-5xl px-3 text-center sm:px-4 lg:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Together, We Can Create a Better Society
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/90 sm:text-lg">
            Whether you wish to volunteer, collaborate on community awareness, or enquire about
            vocational training initiatives, we welcome your participation.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#F28C00] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#d97d00]"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
