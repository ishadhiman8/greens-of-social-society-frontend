export const ACTIVITY_PILLARS = [
  {
    id: 'healthcare',
    number: '01',
    title: 'Healthcare & Awareness',
    subtitle: 'Preventive Education & Community Well-being',
    summary:
      'Organizing informative public awareness campaigns to help families understand prevention, early detection, and healthy living practices. (Note: Activities focus strictly on awareness and health education, not clinical treatment or hospital services.)',
    image: '/photos/community-awareness-1.jpg',
    illustration: 'healthcare',
    linkTo: '/healthcare-welfare',
    items: [
      'Health awareness programs',
      'Medical awareness campaigns',
      'HIV/AIDS awareness',
      'Cancer awareness',
      'Tuberculosis awareness',
      'Diabetes awareness',
      'General disease prevention awareness',
    ],
  },
  {
    id: 'women',
    number: '02',
    title: "Women's Empowerment",
    subtitle: 'Skills for Self-Reliance & Dignity',
    summary:
      'Equipping women and young girls with practical, income-oriented craft and personal care skills to foster economic confidence and community leadership.',
    image: '/photos/women-stitching-workshop.jpg',
    illustration: 'women',
    linkTo: '/women-empowerment',
    items: [
      'Beauty parlour training',
      'Mehndi training',
      'Hair styling',
      'Makeup training',
      'Jewellery making',
      'Fashion designing',
      'Stitching and tailoring',
      'Embroidery and knitting',
    ],
  },
  {
    id: 'education',
    number: '03',
    title: 'Education & Skill Development',
    subtitle: 'Literacy, Digital Skills & Micro-Enterprise',
    summary:
      'Bridging foundational education with hands-on vocational and household product-making skills suited for local self-employment.',
    image: '/photos/women-classroom-training.jpg',
    illustration: 'education',
    linkTo: '/programs',
    items: [
      'Computer training',
      'General education',
      'Speaking courses',
      'Vocational training',
      'Food and fruit preservation',
      'Papad, pickle, incense sticks, candle, soap and cream making',
    ],
  },
  {
    id: 'sports',
    number: '04',
    title: 'Sports & Fitness',
    subtitle: 'Active Youth, Discipline & Teamwork',
    summary:
      'Promoting physical vitality, sportsmanship, and community spirit through structured athletic disciplines, yoga, and local tournaments.',
    image: '/photos/awards-volunteers-stage.jpg',
    illustration: 'sports',
    linkTo: '/programs#sports',
    items: [
      'Football',
      'Badminton',
      'Cricket',
      'Gym training',
      'Yoga training',
      'Sports tournaments',
    ],
  },
  {
    id: 'culture',
    number: '05',
    title: 'Culture & Arts',
    subtitle: 'Creative Expression & Social Theatre',
    summary:
      'Nurturing artistic talent across performing and visual arts while using street theatre (Nukkad Natak) to spread meaningful social messages.',
    image: '/photos/ngo-stage-banner.jpg',
    illustration: 'culture',
    linkTo: '/programs#cultural',
    items: [
      'Dance',
      'Painting',
      'Modelling',
      'Hindi and Bhojpuri film acting courses',
      'Nukkad Natak camps and training',
    ],
  },
  {
    id: 'environment',
    number: '06',
    title: 'Environment & Social Awareness',
    subtitle: 'Cleaner Surroundings & Resilient Communities',
    summary:
      'Mobilizing citizens around environmental stewardship, anti-addiction awareness, and constructive civic participation.',
    image: '/photos/civic-independence-event.jpg',
    illustration: 'environment',
    linkTo: '/contact?subject=Community%20Awareness%20Enquiry',
    items: [
      'Environmental pollution awareness',
      'Drug de-addiction awareness',
      'Community awareness programs',
    ],
  },
];

export const TRAINING_CATEGORIES = [
  {
    id: 'beauty',
    area: 'regional',
    areaLabel: 'Regional Area',
    title: 'Beauty & Personal Care',
    accent: 'Women & Youth Skill Track',
    description:
      'Hands-on skill initiatives focused on personal grooming services, bridal & traditional artistry, and self-employment readiness.',
    programs: [
      {
        title: 'Beauty Parlour',
        description:
          'Foundational salon skills, skincare basics, hygiene standards, and client service orientation.',
        photo: '/photos/women-certificate-cohort.jpg',
        illustration: 'beauty',
      },
      {
        title: 'Mehndi',
        description:
          'Traditional and contemporary henna artistry techniques for festive and bridal occasions.',
        photo: '/photos/women-craft-training.jpg',
        illustration: 'beauty',
      },
      {
        title: 'Hair Styling',
        description:
          'Practical hair care, cutting, braiding, and styling techniques for salon or freelance work.',
        photo: '/photos/women-trainees-group.jpg',
        illustration: 'beauty',
      },
      {
        title: 'Makeup',
        description:
          'Cosmetic application fundamentals, skin-tone preparation, and occasion-ready looks.',
        photo: '/photos/centre-inauguration-1.jpg',
        illustration: 'beauty',
      },
      {
        title: 'Jewellery Making',
        description:
          'Creative handcrafted jewellery design and assembly suitable for home-based micro-enterprise.',
        photo: '/photos/women-embroidery-class.jpg',
        illustration: 'beauty',
      },
      {
        title: 'Beauty and Modelling',
        description:
          'Poise, grooming, presentation confidence, and stage-readiness fundamentals.',
        photo: '/photos/stage-recognition.jpg',
        illustration: 'culture',
      },
    ],
  },
  {
    id: 'vocational',
    area: 'regional',
    areaLabel: 'Regional Area',
    title: 'Vocational Training',
    accent: 'Livelihood & Self-Employment Track',
    description:
      'Practical textile, digital, and cottage-industry skills designed to encourage independent livelihoods.',
    programs: [
      {
        title: 'Stitching',
        description:
          'Garment stitching techniques from basic seams to everyday wear construction.',
        photo: '/photos/women-stitching-workshop.jpg',
        illustration: 'vocational',
      },
      {
        title: 'Embroidery',
        description:
          'Decorative needlework and traditional motif stitching for apparel and home textiles.',
        photo: '/photos/women-embroidery-class.jpg',
        illustration: 'vocational',
      },
      {
        title: 'Knitting',
        description:
          'Hand-knitting patterns and woollen craft skills for seasonal household income.',
        photo: '/photos/women-learning-circle.jpg',
        illustration: 'vocational',
      },
      {
        title: 'Tailoring',
        description:
          'Measurement, pattern drafting, cutting, and custom garment fitting skills.',
        photo: '/photos/women-skill-session.jpg',
        illustration: 'vocational',
      },
      {
        title: 'Computer Training',
        description:
          'Essential computer literacy, office tools, and digital familiarity for students and job seekers.',
        photo: '/photos/computer-literacy-training.jpg',
        illustration: 'education',
      },
      {
        title: 'Food Preservation',
        description:
          'Safe household methods for preserving fruits and seasonal produce to reduce waste.',
        photo: '/photos/program-food-preservation.jpg',
        illustration: 'food',
      },
      {
        title: 'Papad & Pickle Making',
        description:
          'Hygienic small-batch preparation and packaging of traditional papad and pickles.',
        photo: '/photos/program-papad-pickle.jpg',
        illustration: 'food',
      },
      {
        title: 'Incense Stick Making',
        description:
          'Cottage-scale incense stick rolling, fragrance blending, and drying practices.',
        photo: '/photos/program-incense-stick.jpg',
        illustration: 'craft',
      },
      {
        title: 'Candle Making',
        description:
          'Moulded and decorative candle crafting suitable for festive and local markets.',
        photo: '/photos/program-candle-making.jpg',
        illustration: 'craft',
      },
      {
        title: 'Soap & Cream Making',
        description:
          'Small-batch handmade soap and everyday cream formulation fundamentals.',
        photo: '/photos/program-soap-cream.jpg',
        illustration: 'craft',
      },
    ],
  },
  {
    id: 'sports',
    area: 'working',
    areaLabel: 'Working Area',
    title: 'Sports Training',
    accent: 'Fitness & Youth Track',
    description:
      'Athletic and wellness activities encouraging teamwork, stamina, and healthy youth habits.',
    programs: [
      {
        title: 'Football',
        description:
          'Team drills, stamina building, and field coordination for youth participants.',
        photo: '/photos/program-football.jpg',
        illustration: 'sports',
      },
      {
        title: 'Badminton',
        description:
          'Footwork, agility, and racket fundamentals for recreational and competitive play.',
        photo: '/photos/program-badminton.jpg',
        illustration: 'sports',
      },
      {
        title: 'Cricket',
        description:
          'Batting, bowling, fielding basics, and team sportsmanship.',
        photo: '/photos/program-cricket.jpg',
        illustration: 'sports',
      },
      {
        title: 'Gym',
        description:
          'Guided physical conditioning, strength routines, and fitness discipline.',
        photo: '/photos/program-gym.jpg',
        illustration: 'sports',
      },
      {
        title: 'Yoga',
        description:
          'Posture, breathing exercises, and holistic mind-body wellness practices.',
        photo: '/photos/program-yoga.jpg',
        illustration: 'yoga',
      },
    ],
  },
  {
    id: 'cultural',
    area: 'all',
    areaLabel: 'Cultural Track',
    title: 'Cultural Training',
    accent: 'Arts & Performance Track',
    description:
      'Creative programs nurturing artistic expression across visual arts, performance, and regional cinema.',
    programs: [
      {
        title: 'Dance',
        description:
          'Rhythm, choreography, and cultural performance skills for youth and community events.',
        photo: '/photos/program-dance.jpg',
        illustration: 'culture',
      },
      {
        title: 'Painting',
        description:
          'Drawing, colour composition, and expressive visual art techniques.',
        photo: '/photos/program-painting.jpg',
        illustration: 'culture',
      },
      {
        title: 'Modelling',
        description:
          'Stage presence, posture, camera confidence, and portfolio orientation.',
        photo: '/photos/program-modelling.jpg',
        illustration: 'culture',
      },
      {
        title: 'Hindi & Bhojpuri Film Acting',
        description:
          'Dialogue delivery, facial expression, and camera-acting basics for regional cinema.',
        photo: '/photos/program-film-acting.jpg',
        illustration: 'culture',
      },
    ],
  },
];
