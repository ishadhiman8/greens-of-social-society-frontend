import { Link } from 'react-router-dom';
import {
  Sparkles,
  Scissors,
  HeartHandshake,
  Briefcase,
  Users,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SectionHeader from '../components/SectionHeader';

const EMPOWERMENT_TRACKS = [
  {
    title: 'Vocational Skill Development',
    icon: Briefcase,
    description:
      'Structured practical workshops helping women acquire market-relevant craft and livelihood skills in a supportive community setting.',
    photo: '/photos/women-learning-circle.jpg',
  },
  {
    title: 'Beauty & Personal Care Training',
    icon: Sparkles,
    description:
      'Training in beauty parlour fundamentals, mehndi artistry, hair styling, makeup application, and handcrafted jewellery making.',
    photo: '/photos/women-certificate-cohort.jpg',
  },
  {
    title: 'Stitching, Tailoring & Fashion Designing',
    icon: Scissors,
    description:
      'Hands-on garment construction, measurement, cutting, stitching, and fashion design skills geared toward independent work.',
    photo: '/photos/women-stitching-workshop.jpg',
  },
  {
    title: 'Embroidery & Knitting',
    icon: HeartHandshake,
    description:
      'Traditional and decorative needlework, hand embroidery, and seasonal knitting techniques practiced in collaborative women’s cohorts.',
    photo: '/photos/women-embroidery-class.jpg',
  },
];

const PARTICIPATION_HIGHLIGHTS = [
  'Encouraging self-employment opportunities through home-based tailoring, beauty care, and handcrafted goods.',
  'Promoting women’s active participation in local awareness programs, training centre inaugurations, and social development.',
  'Creating safe, welcoming peer learning circles for adolescent girls and women across rural and urban communities.',
  'Leadership guidance led by Senior National Women Chairman Alshifa Bano alongside grassroots coordinators.',
];

export default function WomenEmpowermentPage() {
  return (
    <>
      <PageMeta
        title="Women Empowerment"
        description="Discover GREENS OF SOCIAL SOCIETY's women empowerment initiatives: beauty & personal care, stitching, tailoring, fashion designing, embroidery, knitting, and self-employment pathways."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#004D26] text-white">
        <div className="absolute inset-0">
          <img
            src="/photos/women-embroidery-class.jpg"
            alt="Women participating in needlework and skill training"
            className="h-full w-full object-cover opacity-25"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(120deg, rgba(0,77,38,0.94) 0%, rgba(0,107,50,0.88) 65%, rgba(50,168,82,0.75) 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#83C900]">
              Women&apos;s Empowerment Initiative
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[3.15rem]">
              Empowering Women, Strengthening Communities
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              Practical vocational skills, creative craftsmanship, and community leadership
              opportunities designed to support women&apos;s confidence and economic self-reliance.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">


            </div>
          </div>
        </div>
      </section>

      {/* Core Skill Tracks */}
      <section className="bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Skill Development"
            title="Key Focus Areas for Women's Growth"
            subtitle="Training tracks focused on accessible, practical skills that women can practice independently or within local enterprises."
          />

          <div className="mt-5 grid gap-8 md:grid-cols-2">
            {EMPOWERMENT_TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <article
                  key={track.title}
                  className="overflow-hidden rounded-3xl border border-[#006B32]/15 bg-[#F4FAF3]/50 shadow-sm transition hover:shadow-md"
                >
                  <div className="h-56 overflow-hidden">
                    <img
                      src={track.photo}
                      alt={track.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#006B32] text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#004D26]">
                        {track.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#24352B]/85 sm:text-base">
                      {track.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Self-Employment & Social Participation */}
      <section className="bg-[#F4FAF3] py-6 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Livelihood & Voice"
                title="Self-Employment & Social Participation"
                subtitle="Supporting women not only as skilled earners, but as active decision-makers and community leaders."
              />
              <ul className="mt-4 space-y-3">
                {PARTICIPATION_HIGHLIGHTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-2xl border border-[#006B32]/12 bg-white p-4 text-sm leading-relaxed text-[#24352B]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#32A852]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

            </div>

            <div className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-3xl border border-[#006B32]/12 bg-white p-2 shadow-sm sm:col-span-2">
                  <img
                    src="/photos/women-trainees-group.jpg"
                    alt="Group of women trainees participating in a community workshop"
                    className="h-60 w-full rounded-2xl object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#006B32]/12 bg-white p-2 shadow-sm">
                  <img
                    src="/photos/centre-inauguration-1.jpg"
                    alt="Training centre inauguration with women participants"
                    className="h-40 w-full rounded-xl object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#006B32]/12 bg-white p-2 shadow-sm">
                  <img
                    src="/photos/women-craft-training.jpg"
                    alt="Women practicing craft and vocational tasks together"
                    className="h-40 w-full rounded-xl object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-8">
        <div className="mx-auto max-w-4xl px-3 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl brand-gradient p-8 text-white shadow-lg sm:p-9">
            <Users className="mx-auto h-10 w-10 text-[#83C900]" />
            <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
              Partner or Enquire About Women&apos;s Skill Workshops
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/90 sm:text-base">
              Contact our team to learn about upcoming women&apos;s vocational cohorts, community
              workshops, or volunteer trainer opportunities.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact?subject=Women%20Empowerment%20Workshop%20Enquiry"
                className="rounded-full bg-[#F28C00] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d97d00]"
              >
                Contact Coordination Desk
              </Link>
              <Link
                to="/programs"
                className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#004D26]"
              >
                Explore All Programs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
