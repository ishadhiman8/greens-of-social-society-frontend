import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Sparkles,
  GraduationCap,
  Trophy,
  Palette,
  Leaf,
  CheckCircle2,
  ArrowRight,
  Info,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import ProgramIllustration from '../components/ProgramIllustration';
import { ACTIVITY_PILLARS } from '../data/programs';

const PILLAR_ICONS = {
  healthcare: HeartPulse,
  women: Sparkles,
  education: GraduationCap,
  sports: Trophy,
  culture: Palette,
  environment: Leaf,
};

export default function ActivitiesPage() {
  return (
    <>
      <PageMeta
        title="Our Activities"
        description="Explore the six major initiatives of GREENS OF SOCIAL SOCIETY: Healthcare & Awareness, Women's Empowerment, Education & Skill Development, Sports & Fitness, Culture & Arts, and Environment & Social Awareness."
      />

      {/* Hero */}
      <section className="brand-gradient py-6 text-white sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#83C900]">
              Social Impact &amp; Initiatives
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Our Activities
            </h1>
            <p className="mt-3 text-base leading-relaxed text-white/90 sm:text-lg">
              Six focused community development pillars spanning health awareness, women&apos;s
              livelihood training, education, sports, culture, and social &amp; environmental
              stewardship.
            </p>
          </div>


        </div>
      </section>

      {/* Notice */}
      <div className="border-b border-[#006B32]/10 bg-[#F4FAF3]">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-3.5 text-xs text-[#004D26] sm:px-6 lg:px-8 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C00]" />
          <p>
            Listed initiatives represent the core activity areas of GREENS OF SOCIAL SOCIETY. For
            currently scheduled camps, centres, or active local batches, please{' '}
            <Link to="/contact" className="font-semibold underline hover:text-[#F28C00]">
              contact our office
            </Link>{' '}
            for confirmation.
          </p>
        </div>
      </div>

      {/* 6 Activity Pillars */}
      <section className="divide-y divide-[#006B32]/10 bg-white">
        {ACTIVITY_PILLARS.map((pillar, index) => {
          const Icon = PILLAR_ICONS[pillar.id] || Leaf;
          const isReversed = index % 2 === 1;

          return (
            <div
              key={pillar.id}
              id={pillar.id}
              className={index % 2 === 1 ? 'bg-[#F4FAF3]/60 py-8 sm:py-10' : 'bg-white py-6 sm:py-8'}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  {/* Visual */}
                  <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="overflow-hidden rounded-3xl border border-[#006B32]/15 bg-white p-2.5 shadow-sm">
                      {pillar.id === 'healthcare' || pillar.id === 'sports' ? (
                        <div className="space-y-2.5">
                          <img
                            src={pillar.image}
                            alt={pillar.title}
                            className="h-56 w-full rounded-2xl object-cover"
                            loading="lazy"
                          />
                          <ProgramIllustration
                            type={pillar.illustration}
                            className="h-32 rounded-2xl"
                          />
                        </div>
                      ) : (
                        <img
                          src={pillar.image}
                          alt={pillar.title}
                          className="h-80 w-full rounded-2xl object-cover"
                          loading="lazy"
                        />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#006B32] text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-[#F28C00]">
                          Initiative {pillar.number}
                        </span>
                        <h2 className="font-display text-2xl font-bold text-[#004D26] sm:text-3xl">
                          {pillar.title}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-2 text-sm font-semibold text-[#32A852]">{pillar.subtitle}</p>
                    <p className="mt-4 text-sm leading-relaxed text-[#24352B]/85 sm:text-base">
                      {pillar.summary}
                    </p>

                    <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {pillar.items.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border border-[#006B32]/12 bg-white px-4 py-3 text-sm font-medium text-[#004D26] shadow-2xs"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#32A852]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        to={pillar.linkTo}
                        className="inline-flex items-center gap-2 rounded-full bg-[#006B32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#004D26]"
                      >
                        <span>Explore Dedicated Details</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/contact?subject=${encodeURIComponent(`Activity Enquiry: ${pillar.title}`)}`}
                        className="inline-flex items-center gap-2 rounded-full border border-[#006B32]/25 bg-white px-6 py-3 text-sm font-semibold text-[#004D26] transition hover:bg-[#F4FAF3]"
                      >
                        <span>Enquire / Volunteer</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
