export interface NavItem {
  label: string;
  href: string;
}

export interface HeroSlide {
  id: string;
  type: "video" | "image";
  videoSrc?: string;
  image: string;
  mediaPosition: "building" | "people";
  badge: string;
  titleLight: string;
  titleStrong: string;
  titleAccent: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface AcademicStage {
  id: string;
  label: string;
  grades: string;
  title: string;
  summary: string;
  pillars: { title: string; detail: string; icon: "spark" | "compass" | "book" | "award" }[];
  subjects: string[];
  image: string;
  alt: string;
}

export interface SportSlide {
  category: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export interface TrusteeItem {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface TourSpot {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
}

export interface NewsItem {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
}

export interface TestimonialItem {
  quote: string;
  parentName: string;
  studentGrade: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SisterSchool {
  name: string;
  location: string;
  logo: string;
  url: string;
}

export const schoolInfo = {
  name: "Vani Vidyalaya",
  tagline: "Senior Secondary & Junior College",
  group: "A Unit of Meenakshi Group of Institutions",
  affiliation: "Affiliated to CBSE, New Delhi • Affiliation No. 1930186",
  affiliationCode: "1930186",
  established: "Since 2002",
  address: "No. 12, Vembuliamman Koil St, West K.K. Nagar, Chennai – 600 078",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Vani+Vidyalaya+Senior+Secondary+Junior+College+No+12+Vembuliamman+Koil+St+West+KK+Nagar+Chennai+600078",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Vani%20Vidyalaya%20West%20KK%20Nagar%20Chennai&t=&z=15&ie=UTF8&iwloc=B&output=embed",
  phone: "+91 89259 77092",
  phoneHref: "tel:+918925977092",
  email: "admin@vanividyalaya.edu.in",
  emailHref: "mailto:admin@vanividyalaya.edu.in",
  officeHours: "Monday – Saturday: 9:00 AM – 4:00 PM",
  website: "vanividyalaya.edu.in",
  logo: "/assets/logos/vani-new-logo.webp",
  favicon: "/assets/logos/favicon.webp",
  mgiLogo: "/assets/logos/mgi-logo.webp",
  mgiUrl: "https://mat.org.in",
  reachCampusImage: "/assets/campus/hero-campus.webp",
};

export const navItems: NavItem[] = [
  { label: "About", href: "#foundations" },
  { label: "Trustees", href: "#trustees" },
  { label: "Pathways", href: "#explore" },
  { label: "Sports", href: "#champions" },
  { label: "Campus", href: "#virtual-tour" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
];

export const heroSlides: HeroSlide[] = [
  {
    id: "campus-film",
    type: "video",
    videoSrc: "/assets/video/mgi-ad.mp4",
    image: "/assets/campus/hero-campus.webp",
    mediaPosition: "building",
    badge: "Admissions Open 2027–28 • Pre-KG to XII",
    titleLight: "Where Heritage",
    titleStrong: "Meets",
    titleAccent: "Excellence.",
    subtitle:
      "Vani Vidyalaya Senior Secondary & Junior College — nurturing confident CBSE learners in West K.K. Nagar, Chennai since 2002.",
    primaryCta: { label: "Academic Pathways", href: "#explore" },
    secondaryCta: { label: "Campus Tour", href: "#virtual-tour" },
  },
  {
    id: "students-excellence",
    type: "image",
    image: "/assets/campus/students-group.webp",
    mediaPosition: "people",
    badge: "CBSE Affiliation No. 1930186",
    titleLight: "Inspiring",
    titleStrong: "Tomorrow's",
    titleAccent: "Leaders.",
    subtitle:
      "Consistent 100% Class X & XII Board pass rates powered by experienced faculty, smart classrooms, and hands-on STEM laboratories.",
    primaryCta: { label: "Explore Programs", href: "#explore" },
    secondaryCta: { label: "Admissions FAQ", href: "#admissions" },
  },
  {
    id: "achievers-culture",
    type: "image",
    image: "/assets/campus/achievers.webp",
    mediaPosition: "people",
    badge: "Sports, Culture & Leadership",
    titleLight: "Built for",
    titleStrong: "Champions",
    titleAccent: "& Creators.",
    subtitle:
      "Celebrating state-level medalists, cultural prodigies, and well-rounded achievers across athletics, Silambam, music, and dance.",
    primaryCta: { label: "Explore Sports", href: "#champions" },
    secondaryCta: { label: "Reach Us", href: "#contact" },
  },
];

export const marqueeAnnouncements: string[] = [
  "Admissions open for Academic Year 2027–28 — Pre-KG to Grade XII",
  "100% CBSE Class X & XII Board Pass Rate with School Distinctions",
  "Guided Campus Tours: Monday to Saturday, 9:00 AM – 4:00 PM",
  "State-level Skating & Robotics Championship achievers honored",
  "A Unit of Meenakshi Group of Institutions — West K.K. Nagar, Chennai",
];

export const foundationStats: StatItem[] = [
  { value: 22, suffix: "+", label: "Years of Excellence" },
  { value: 500, suffix: "+", label: "Happy Students" },
  { value: 40, suffix: "+", label: "Dedicated Faculty" },
  { value: 100, suffix: "%", label: "Board Pass Rate" },
];

/* Completely redesigned content: NEP-aligned CBSE Academic Pathways & Learning Journey */
export const academicStages: AcademicStage[] = [
  {
    id: "foundational",
    label: "Foundational",
    grades: "Pre-KG – Grade II",
    title: "Joyful Discovery & Strong Early Habits",
    summary:
      "Play-based phonics, sensory numeracy, storytelling, and warm cultural celebrations spark curiosity and emotional security in every young learner.",
    pillars: [
      {
        title: "Phonics & Language Fluency",
        detail: "Interactive reading circles building confident English & Tamil expression.",
        icon: "spark",
      },
      {
        title: "Concrete Numeracy",
        detail: "Activity kits, patterns, and puzzles making early math joyful.",
        icon: "compass",
      },
      {
        title: "Values & Motor Growth",
        detail: "Music, rhythm, art, and cultural festivals woven into weekly routines.",
        icon: "award",
      },
    ],
    subjects: ["English", "Tamil / Hindi", "Numeracy", "EVS", "Art & Rhythm"],
    image: "/assets/campus/festivals.webp",
    alt: "Young learners celebrating cultural activities at Vani Vidyalaya",
  },
  {
    id: "preparatory",
    label: "Preparatory",
    grades: "Grades III – V",
    title: "Curiosity-Led Concept Mastery",
    summary:
      "Structured NCERT foundations blend seamlessly with project work, oral presentations, coding readiness, and collaborative team learning.",
    pillars: [
      {
        title: "Inquiry-Based Science",
        detail: "Simple experiments and observation journals turning questions into clarity.",
        icon: "compass",
      },
      {
        title: "Reading & Expression",
        detail: "Guided library hours strengthening comprehension, vocabulary, and speaking.",
        icon: "book",
      },
      {
        title: "Digital & Creative Skills",
        detail: "Early computing logic, visual arts, yoga, and heritage sports.",
        icon: "spark",
      },
    ],
    subjects: ["English", "II Language", "Mathematics", "Science", "Social Studies", "IT"],
    image: "/assets/campus/library.webp",
    alt: "Preparatory students reading together in the central library",
  },
  {
    id: "middle",
    label: "Middle School",
    grades: "Grades VI – VIII",
    title: "Analytical Thinking & Real-World Skills",
    summary:
      "Students transition to deeper subject specialization, laboratory experimentation, structured robotics, debate clubs, and leadership responsibilities.",
    pillars: [
      {
        title: "STEM & Lab Exposure",
        detail: "Dedicated Physics, Chemistry, Biology, and coding lab practicals.",
        icon: "compass",
      },
      {
        title: "Logical & Olympiad Prep",
        detail: "Guided problem-solving sessions fostering competitive academic confidence.",
        icon: "award",
      },
      {
        title: "House Leadership & Clubs",
        detail: "Active roles in eco, literary, music, and inter-school sports squads.",
        icon: "spark",
      },
    ],
    subjects: ["Languages", "Mathematics", "Physics", "Chemistry", "Biology", "Robotics & CS"],
    image: "/assets/campus/biology-lab.webp",
    alt: "Middle school students collaborating during science learning",
  },
  {
    id: "senior",
    label: "Senior Secondary",
    grades: "Grades IX – XII",
    title: "Board Distinction & Career Readiness",
    summary:
      "Focused CBSE mentorship across Science and Commerce streams with intensive practical coaching, personalized revision plans, and career guidance.",
    pillars: [
      {
        title: "100% Board Mentorship",
        detail: "Individual performance tracking, doubt-clearing clinics, and mock assessments.",
        icon: "award",
      },
      {
        title: "Science & Commerce Streams",
        detail: "Expert faculty across PCM, PCB, Computer Science, Accountancy & Economics.",
        icon: "book",
      },
      {
        title: "Higher-Ed & Entrance Edge",
        detail: "Analytical rigor supporting NEET, JEE, CA, and premier university pathways.",
        icon: "compass",
      },
    ],
    subjects: ["PCM / PCB", "Computer Science", "Accountancy", "Business Studies", "Economics"],
    image: "/assets/campus/physics-lab.webp",
    alt: "Senior secondary students conducting physics practical experiments",
  },
];

export const pathwayHighlights = [
  "NEP 2020 Aligned CBSE",
  "Individual Mentorship",
  "Experiential STEM Labs",
  "Career & Board Guidance",
];

export const sportsSlides: SportSlide[] = [
  {
    category: "Court Sports",
    title: "Basketball & Agility",
    subtitle: "Structured drills, teamwork, and inter-school tournaments",
    image: "/assets/campus/sports.webp",
    alt: "Vani Vidyalaya outdoor sports training",
  },
  {
    category: "Nets & Field",
    title: "Cricket Academy",
    subtitle: "Dedicated net sessions building batting, bowling & match poise",
    image: "/assets/gallery/cricket.webp",
    alt: "Vani Vidyalaya cricket team",
  },
  {
    category: "Track & Parade",
    title: "Athletics & Sports Day",
    subtitle: "School band, house marches, and track championship events",
    image: "/assets/gallery/march-past.webp",
    alt: "Vani Vidyalaya marching band",
  },
  {
    category: "Martial Arts",
    title: "Karate Training",
    subtitle: "Discipline, self-defense, focus, and state-level tournaments",
    image: "/assets/gallery/karate.webp",
    alt: "Vani Vidyalaya karate students",
  },
  {
    category: "Heritage Art",
    title: "Silambam",
    subtitle: "Tamil Nadu's iconic traditional martial art building agility",
    image: "/assets/gallery/silambam.webp",
    alt: "Silambam coaching session",
  },
  {
    category: "Wellness",
    title: "Yoga & Mindfulness",
    subtitle: "Daily posture, breathwork, and mental clarity for learners",
    image: "/assets/gallery/yoga.webp",
    alt: "Yoga session at school",
  },
  {
    category: "Cultural Arts",
    title: "Vocal Music Circle",
    subtitle: "Rhythm, harmony, and confidence for inter-school festivals",
    image: "/assets/gallery/singing.webp",
    alt: "Students singing together",
  },
  {
    category: "Classical Dance",
    title: "Bharatanatyam",
    subtitle: "Grace, expression, and classical rhythm rooted in tradition",
    image: "/assets/gallery/bharatanatyam.webp",
    alt: "Bharatanatyam dance class",
  },
];

export const boardTrustees: TrusteeItem[] = [
  {
    name: "Tmt. Meenakshi Ammal",
    role: "Founder",
    bio: "Visionary philanthropist who established the Meenakshi Group to bring value-based education to every family.",
    image: "/assets/leadership/meenakshi-ammal.webp",
  },
  {
    name: "Thiru A.N. Radhakrishnan",
    role: "Founder Chairman",
    bio: "Decades of academic leadership guiding institutions across Chennai and Uthiramerur with discipline and grace.",
    image: "/assets/leadership/radhakrishnan.webp",
  },
  {
    name: "Mrs. Gomathi Radhakrishnan",
    role: "Managing Trustee",
    bio: "Championing student wellbeing, cultural roots, and warm classrooms where every child thrives with confidence.",
    image: "/assets/leadership/gomathi.webp",
  },
];

export const chairmanProfile = {
  name: "Dr. G. Ra. Gokul",
  role: "Chairman & Trustee",
  image: "/assets/leadership/chairman-gokul.webp",
  message:
    "At Vani Vidyalaya, education goes far beyond textbooks and examinations. Our commitment is to nurture curious thinkers, compassionate citizens, and fearless leaders equipped with strong CBSE academics, modern technology, athletics, and timeless cultural values.",
  highlight:
    "Every child who walks through our gates deserves individual attention, safe inspiration, and the confidence to excel in a changing world.",
};

export const tourSpots: TourSpot[] = [
  {
    id: "ground",
    label: "Sports Ground",
    title: "Parade Ground & Track",
    description:
      "Expansive venue for annual sports day, flag hoisting, house marches, and athletics.",
    image: "/assets/campus/flag-hoisting.webp",
  },
  {
    id: "physics",
    label: "Physics Lab",
    title: "Senior Secondary Physics Lab",
    description:
      "Optics, electricity, and mechanics workbenches guided by experienced faculty.",
    image: "/assets/campus/physics-lab.webp",
  },
  {
    id: "chemistry",
    label: "Chemistry Lab",
    title: "Analytical Chemistry Lab",
    description:
      "Well-ventilated stations for titration, analysis, and safe practical learning.",
    image: "/assets/campus/chemistry-lab.webp",
  },
  {
    id: "library",
    label: "Library",
    title: "Central Library & Reading Hall",
    description:
      "Quiet study space filled with CBSE references, journals, and literature.",
    image: "/assets/campus/library.webp",
  },
  {
    id: "computer",
    label: "Computer Lab",
    title: "IT & Robotics Lab",
    description:
      "Modern computing stations supporting coding, logic, and STEM challenges.",
    image: "/assets/campus/computer-lab.webp",
  },
];

export const newsItems: NewsItem[] = [
  {
    id: "achievers-2026",
    category: "Achievement",
    date: "Dec 2026",
    title: "Annual Achievers & Graduation Showcase",
    excerpt:
      "Students brought home trophies and honors across academic and cultural arenas.",
    image: "/assets/campus/achievers.webp",
    alt: "Vani Vidyalaya achievers",
  },
  {
    id: "skating",
    category: "Sports",
    date: "Nov 2026",
    title: "State Skating Podium Medal Wins",
    excerpt: "Proud moments waving the Vani Vidyalaya flag on the winner's stand.",
    image: "/assets/news/skating.webp",
    alt: "Skating championship podium",
  },
  {
    id: "pongal",
    category: "Campus Life",
    date: "Jan 2026",
    title: "Pongal & Harvest Festival Joy",
    excerpt: "Pre-primary students celebrated culture, gratitude, and traditions.",
    image: "/assets/campus/festivals.webp",
    alt: "Pongal celebration at school",
  },
  {
    id: "silambam",
    category: "Heritage Sports",
    date: "Oct 2026",
    title: "Silambam Coaching & Discipline",
    excerpt: "Students mastering Tamil Nadu's iconic martial art form.",
    image: "/assets/gallery/silambam.webp",
    alt: "Silambam session",
  },
  {
    id: "music",
    category: "Performing Arts",
    date: "Sep 2026",
    title: "Vocal Music Circle Showcase",
    excerpt: "Guided sessions building rhythm, harmony, and stage poise.",
    image: "/assets/gallery/singing.webp",
    alt: "Vocal music class",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    quote:
      "An extraordinary balance of strong CBSE academics, warmth, and values. Every teacher knows each child individually and encourages their potential.",
    parentName: "Mrs. Anitha Krishnan",
    studentGrade: "Parent of Grade VIII",
    image: "/assets/testimonials/tes1.webp",
  },
  {
    quote:
      "Dedicated board mentoring and structured discipline helped me grow in confidence both academically and on stage.",
    parentName: "Mr. Karthik Narayanan",
    studentGrade: "Alumni • Batch of 2022",
    image: "/assets/testimonials/tes2.webp",
  },
  {
    quote:
      "The science labs and faculty sparked my passion for medicine early on. Deeply grateful for the strong foundation I received here.",
    parentName: "Dr. Priya Sundaram",
    studentGrade: "Alumni • Medical Graduate",
    image: "/assets/testimonials/tes3.webp",
  },
  {
    quote:
      "From athletics and Silambam to coding competitions, co-curricular opportunities shaped my teamwork and leadership.",
    parentName: "Mr. Rahul Venkat",
    studentGrade: "Alumni • Software Engineer",
    image: "/assets/testimonials/tes4.webp",
  },
  {
    quote:
      "Transparent communication and genuine care for student growth have made our family's journey wonderful from day one.",
    parentName: "Mr. Sanjay Balasubramanian",
    studentGrade: "Parent of Grade X",
    image: "/assets/testimonials/tes5.webp",
  },
];

export const admissionFaqs: FaqItem[] = [
  {
    question: "Which grades are open for Admissions 2027–28?",
    answer:
      "Admissions are open from Pre-KG through Grade XII across Science and Commerce streams, subject to seat availability.",
  },
  {
    question: "Which board is Vani Vidyalaya affiliated to?",
    answer: "Affiliated to CBSE, New Delhi — Affiliation No. 1930186.",
  },
  {
    question: "Can parents tour the campus before applying?",
    answer:
      "Yes! Guided visits run Monday to Saturday, 9:00 AM – 4:00 PM. Call us or submit the enquiry form to book a slot.",
  },
  {
    question: "What documents are needed for admission?",
    answer:
      "Birth Certificate, Aadhaar copy, passport-size photos, previous report card, and Transfer Certificate (for Grade I+).",
  },
  {
    question: "Are sports & transport facilities available?",
    answer:
      "Yes — coaching in Basketball, Cricket, Athletics, Karate, Silambam, Yoga, Music & Dance, plus safe bus routes across West K.K. Nagar and nearby areas.",
  },
];

export const gradeOptions: string[] = [
  "Pre-KG",
  "LKG",
  "UKG",
  "Grade I",
  "Grade II",
  "Grade III",
  "Grade IV",
  "Grade V",
  "Grade VI",
  "Grade VII",
  "Grade VIII",
  "Grade IX",
  "Grade X",
  "Grade XI (Science / Commerce)",
  "Grade XII",
];

export const sisterSchools: SisterSchool[] = [
  {
    name: "Arulmigu Meenakshi Amman Hr. Sec. School",
    location: "Chennai",
    logo: "/assets/logos/amahss.png",
    url: "https://amahss.edu.in",
  },
  {
    name: "Arulmigu Meenakshi Amman Public School",
    location: "Chennai",
    logo: "/assets/logos/amaps.png",
    url: "https://amaps.edu.in",
  },
  {
    name: "Kanchi Vani Vidyalaya",
    location: "Enathur, Kanchipuram",
    logo: "/assets/logos/kvvs.png",
    url: "https://kvvs.edu.in",
  },
  {
    name: "Meenakshi Ammal Global School",
    location: "Uthiramerur",
    logo: "/assets/logos/mags.png",
    url: "https://mags.edu.in",
  },
  {
    name: "Meenakshi Ammal Matric Hr. Sec. School",
    location: "Uthiramerur",
    logo: "/assets/logos/mamhss.png",
    url: "https://mamhss.edu.in",
  },
];

export const footerColumns = [
  {
    heading: "About",
    links: [
      { label: "Our Legacy", href: "#foundations" },
      { label: "Trustees", href: "#trustees" },
      { label: "Campus Tour", href: "#virtual-tour" },
      { label: "News", href: "#news" },
    ],
  },
  {
    heading: "Academics",
    links: [
      { label: "Academic Pathways", href: "#explore" },
      { label: "Foundational & Primary", href: "#explore" },
      { label: "Senior Secondary", href: "#explore" },
      { label: "Sports", href: "#champions" },
    ],
  },
  {
    heading: "Admissions",
    links: [
      { label: "Admission FAQs", href: "#admissions" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Sister Schools", href: "#sister-schools" },
      { label: "Reach Us", href: "#contact" },
    ],
  },
];
