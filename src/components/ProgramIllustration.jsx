import {
  HeartPulse,
  Scissors,
  Sparkles,
  Laptop,
  Trophy,
  Palette,
  Leaf,
  Users,
  Utensils,
  Flame,
  Activity,
} from 'lucide-react';

const ILLUSTRATION_MAP = {
  healthcare: {
    Icon: HeartPulse,
    label: 'Preventive Health Awareness',
    bg: 'from-[#E6F6EC] via-[#F4FAF3] to-[#DCF2E3]',
    accent: '#006B32',
    badge: '#F28C00',
  },
  women: {
    Icon: Sparkles,
    label: "Women's Skill & Livelihood",
    bg: 'from-[#E8F7E6] via-[#F4FAF3] to-[#D9F0DF]',
    accent: '#006B32',
    badge: '#F28C00',
  },
  beauty: {
    Icon: Sparkles,
    label: 'Beauty & Personal Care',
    bg: 'from-[#ECF8E8] via-[#F4FAF3] to-[#E2F3DC]',
    accent: '#006B32',
    badge: '#32A852',
  },
  vocational: {
    Icon: Scissors,
    label: 'Tailoring & Craft Skills',
    bg: 'from-[#E5F5EB] via-[#F4FAF3] to-[#D6EEDF]',
    accent: '#004D26',
    badge: '#32A852',
  },
  education: {
    Icon: Laptop,
    label: 'Education & Digital Literacy',
    bg: 'from-[#E7F6EC] via-[#F4FAF3] to-[#DAF1E2]',
    accent: '#006B32',
    badge: '#83C900',
  },
  food: {
    Icon: Utensils,
    label: 'Food & Fruit Preservation',
    bg: 'from-[#EFF8E4] via-[#F4FAF3] to-[#E2F2D3]',
    accent: '#006B32',
    badge: '#F28C00',
  },
  craft: {
    Icon: Flame,
    label: 'Cottage Enterprise Crafts',
    bg: 'from-[#ECF7E6] via-[#F4FAF3] to-[#DFF0D8]',
    accent: '#004D26',
    badge: '#F28C00',
  },
  sports: {
    Icon: Trophy,
    label: 'Sports & Physical Fitness',
    bg: 'from-[#E6F6EB] via-[#F4FAF3] to-[#D6EFE0]',
    accent: '#006B32',
    badge: '#F28C00',
  },
  yoga: {
    Icon: Activity,
    label: 'Yoga & Holistic Wellness',
    bg: 'from-[#EAF7EA] via-[#F4FAF3] to-[#D8F0DC]',
    accent: '#006B32',
    badge: '#32A852',
  },
  culture: {
    Icon: Palette,
    label: 'Culture, Arts & Theatre',
    bg: 'from-[#EEF7E5] via-[#F4FAF3] to-[#DFEFD4]',
    accent: '#004D26',
    badge: '#F28C00',
  },
  environment: {
    Icon: Leaf,
    label: 'Environment & Social Welfare',
    bg: 'from-[#E5F6E9] via-[#F4FAF3] to-[#D2EED9]',
    accent: '#006B32',
    badge: '#83C900',
  },
  youth: {
    Icon: Users,
    label: 'Youth & Community Engagement',
    bg: 'from-[#E6F5EA] via-[#F4FAF3] to-[#D7EFE0]',
    accent: '#006B32',
    badge: '#32A852',
  },
};

export default function ProgramIllustration({ type = 'education', className = '' }) {
  const config = ILLUSTRATION_MAP[type] || ILLUSTRATION_MAP.education;
  const { Icon, label, bg, badge } = config;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${bg} flex flex-col items-center justify-center p-6 ${className}`}
      role="img"
      aria-label={label}
    >
      {/* Decorative organic rings */}
      <svg
        viewBox="0 0 240 160"
        className="absolute inset-0 h-full w-full opacity-35 pointer-events-none"
        aria-hidden="true"
      >
        <circle cx="32" cy="28" r="46" fill="#32A852" fillOpacity="0.14" />
        <circle cx="212" cy="134" r="54" fill="#83C900" fillOpacity="0.18" />
        <path
          d="M0 135 Q 75 95, 145 125 T 240 110 L 240 160 L 0 160 Z"
          fill="#006B32"
          fillOpacity="0.08"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-[#006B32]/15">
          <Icon className="h-8 w-8 text-[#006B32]" strokeWidth={1.8} />
          <span
            className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 rounded-full ring-2 ring-white"
            style={{ backgroundColor: badge }}
          />
        </div>
        <span className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#004D26]/80">
          {label}
        </span>
      </div>
    </div>
  );
}
