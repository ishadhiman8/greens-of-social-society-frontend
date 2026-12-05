import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, Sparkles, MapPin } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import ProgramIllustration from '../components/ProgramIllustration';
import { REGIONAL_STATES_AND_UTS } from '../data/organization';
import { TRAINING_CATEGORIES } from '../data/programs';
import { apiRequest, getMediaUrl } from '../lib/api';

const AREA_META = {
  all: {
    badge: 'Our Areas',
    title: 'Our Areas',
    description:
      'Explore our Regional Area programs (Beauty & Personal Care and Vocational Training), Working Area programs (Sports Training), and Cultural Training tracks.',
  },
  regional: {
    badge: 'Regional Area',
    title: 'Regional Area',
    description:
      'Beauty & Personal Care and Vocational Training programs designed to support employability, creativity, and self-reliance.',
  },
  working: {
    badge: 'Working Area',
    title: 'Working Area',
    description:
      'Sports Training programs encouraging teamwork, stamina, fitness, and healthy youth habits across our working areas.',
  },
};

function buildCategoriesFromDb(dbItems, areaFilter) {
  const filteredItems =
    areaFilter === 'all' ? dbItems : dbItems.filter((item) => item.area === areaFilter);

  return TRAINING_CATEGORIES.map((cat) => {
    const programs = filteredItems.filter((item) => item.categoryId === cat.id);
    return {
      ...cat,
      programs,
    };
  }).filter((cat) => cat.programs.length > 0);
}

export default function ProgramsPage({ areaFilter = 'all' }) {
  const [selectedArea, setSelectedArea] = useState(areaFilter);
  const [dbAreaItems, setDbAreaItems] = useState(null);

  useEffect(() => {
    setSelectedArea(areaFilter);
  }, [areaFilter]);

  useEffect(() => {
    let cancelled = false;
    apiRequest('/api/areas')
      .then(({ ok, payload }) => {
        if (!cancelled && ok && Array.isArray(payload?.items)) {
          setDbAreaItems(payload.items);
        }
      })
      .catch(() => {
        // Fallback to static TRAINING_CATEGORIES if backend/MongoDB is unavailable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const meta = AREA_META[selectedArea] || AREA_META.all;

  const visibleCategories = useMemo(() => {
    if (Array.isArray(dbAreaItems)) {
      return buildCategoriesFromDb(dbAreaItems, selectedArea);
    }
    return selectedArea === 'all'
      ? TRAINING_CATEGORIES
      : TRAINING_CATEGORIES.filter((cat) => cat.area === selectedArea);
  }, [dbAreaItems, selectedArea]);

  return (
    <>
      <PageMeta
        title={meta.title}
        description="Categorized training areas listed by GREENS OF SOCIAL SOCIETY across Regional Area (Beauty & Personal Care, Vocational Training) and Working Area (Sports Training)."
      />

      {/* Hero */}
      <section className="brand-gradient py-14 text-white sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#83C900]">
              {meta.badge}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              {meta.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              {meta.description}
            </p>
          </div>
        </div>
      </section>

      {/* Area Switcher Bar */}
      <div className="border-b border-[#006B32]/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 sm:px-6 lg:px-8">


        </div>
      </div>

      {/* Verification notice (no fabricated fees/dates) */}
      <div className="border-b border-[#006B32]/10 bg-[#F4FAF3]">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-3.5 text-xs text-[#004D26] sm:px-6 lg:px-8 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C00]" />
          <p>
            Batch availability, local centre schedule, and enrolment details are confirmed directly
            by our coordination desk. Click <strong>Enquire</strong> on any program below to check
            upcoming availability.
          </p>
        </div>
      </div>

      {/* Categorized Sections */}
      <div className="divide-y divide-[#006B32]/10 bg-white">
        {visibleCategories.map((category, idx) => (
          <section
            key={category.id}
            id={category.id}
            className={idx % 2 === 1 ? 'bg-[#F4FAF3]/60 py-5 sm:py-10' : 'bg-white py-6 sm:py-10'}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#006B32]/10 px-3.5 py-1 text-xs font-semibold text-[#006B32]">
                    <Sparkles className="h-3.5 w-3.5 text-[#F28C00]" />
                    {category.areaLabel ? `${category.areaLabel} • ${category.accent}` : category.accent}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#004D26] sm:text-3xl">
                    {category.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-[#24352B]/80 sm:text-base">
                    {category.description}
                  </p>
                </div>
                <span className="rounded-full bg-[#F4FAF3] px-4 py-1.5 text-xs font-semibold text-[#006B32] ring-1 ring-[#006B32]/15">
                  {category.programs.length} Programs Listed
                </span>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {category.programs.map((program) => (
                  <article
                    key={program._id || program.title}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-[#006B32]/12 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="h-44 overflow-hidden">
                      {program.photo ? (
                        <img
                          src={getMediaUrl(program.photo)}
                          alt={program.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <ProgramIllustration type={program.illustration} className="h-full w-full" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-3">
                      <h3 className="font-display text-lg font-bold text-[#004D26]">
                        {program.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#24352B]/80">
                        {program.description}
                      </p>
                      <div className="mt-5 pt-3 border-t border-[#006B32]/10">

                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* All Rural & Urban Regional Coverage (Shown on Regional Area) */}
      {selectedArea === 'regional' && (
        <section className="border-t border-[#006B32]/10 bg-[#F4FAF3]/75 py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-[#006B32]/15 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4FAF3] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#006B32]">
                    <MapPin className="h-3.5 w-3.5 text-[#F28C00]" />
                    <span>All Rural &amp; Urban Areas</span>
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#004D26] sm:text-3xl">
                    States &amp; Union Territories Coverage
                  </h2>
                  <p className="mt-1 text-sm text-[#24352B]/80">
                    Training, welfare, and outreach programs extending across rural and urban regions throughout all listed Indian States and Union Territories.
                  </p>
                </div>
                <span className="self-start rounded-full bg-[#006B32] px-3.5 py-1 text-xs font-semibold text-white">
                  {REGIONAL_STATES_AND_UTS.length} States &amp; UTs
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {REGIONAL_STATES_AND_UTS.map((region) => (
                  <div
                    key={region}
                    className="flex items-center gap-2 rounded-xl border border-[#006B32]/12 bg-[#F4FAF3]/60 px-3 py-2 text-xs font-semibold text-[#004D26]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28C00]" />
                    <span>{region}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="brand-gradient py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold sm:text-4xl">
            Interested in Joining Our Training Programs?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/90 sm:text-base">
            Reach out to our coordination team to confirm upcoming training centres, schedule
            availability, and enrolment steps.
          </p>
          <div className="mt-7">
            <Link
              to="/contact?subject=Training%20Program%20Enquiry"
              className="inline-flex items-center gap-2 rounded-full bg-[#F28C00] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#d97d00]"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
