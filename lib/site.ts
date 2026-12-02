// All content below is taken from the current besteducationabroad.in pages.

export const contact = {
  phoneDisplay: "+91-966-771-6185",
  phoneHref: "tel:+919667716185",
  email: "info@besteducationabroad.in",
  whatsapp: "https://api.whatsapp.com/send/?phone=919667716185&text&type=phone_number&app_absent=0",
  address: "Gurugram, Haryana, India",
};

export const socials = {
  instagram: "https://www.instagram.com/besteducationabroad?igsh=eTJ2Ym53OXJkOGk0",
  facebook: "https://www.facebook.com/BestEducationAbroad",
  youtube: "https://youtube.com/@besteducationabroad9314",
  whatsapp: contact.whatsapp,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/go-global", label: "For Universities" },
  { href: "/for-students", label: "For Students" },
  { href: "/destination", label: "Destinations" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact-us", label: "Contact" },
];

export const universityServices = [
  "India market development",
  "Local representation",
  "Student recruitment",
  "School partnerships",
  "Digital campaigns",
  "Events",
  "Market intelligence",
  "Recruitment reporting",
];

export const studentServices = [
  "Programme selection",
  "Eligibility assessment",
  "Application support",
  "Scholarship information",
  "Documentation guidance",
  "Pre-departure support",
  "Post-arrival guidance",
];

export const videos = {
  universities: "_wuJDCkFrS0",
  students: "kK8AJlgfLHs",
};

export type University = {
  name: string;
  country: "Finland" | "Ireland" | "Canada" | "Japan";
  note: string;
  logo?: string;
  official?: boolean;
};

export const universities: University[] = [
  { name: "University of Oulu", country: "Finland", note: "Business Bachelor's & Master's Degree", logo: "oulu", official: true },
  { name: "Åbo Akademi University", country: "Finland", note: "Business Bachelor's & Master's Degree", logo: "abo-akademi", official: true },
  { name: "Karelia University of Applied Sciences", country: "Finland", note: "Social and Health Care", logo: "karelia", official: true },
  { name: "Diaconia University of Applied Sciences", country: "Finland", note: "", official: true },
  { name: "Helsinki University", country: "Finland", note: "Bachelor's & Master's", logo: "helsinki", official: true },
  { name: "Haaga-Helia", country: "Finland", note: "Business, Engineering, Bachelor's & Master's", logo: "haaga-helia", official: true },
  { name: "Centria", country: "Finland", note: "Business Bachelor's & Master's Degree", logo: "centria", official: true },
  { name: "XAMK", country: "Finland", note: "Engineering Automation, MBA, BBA, Tourism", logo: "xamk" },
  { name: "SeAMK", country: "Finland", note: "Business Courses", logo: "seamk" },
  { name: "Lapland AMK", country: "Finland", note: "Bachelor's International Relations & Business Economics", logo: "lapland" },
  { name: "Maynooth University", country: "Ireland", note: "Employment rate 96%", logo: "maynooth" },
  { name: "University of Limerick", country: "Ireland", note: "Bachelor of Business Administration, Accounting, Supply Chain", logo: "limerick" },
  { name: "Yorkville University", country: "Canada", note: "Bachelor of Business Administration · Fastest admission", logo: "yorkville" },
  { name: "Algoma University", country: "Canada", note: "Bachelor's Degree in Business" },
  { name: "Conestoga College", country: "Canada", note: "Advanced College Diploma - Animation and others", logo: "conestoga" },
  { name: "St. Clair College (W)", country: "Canada", note: "Post-Graduate Certificate - HRM", logo: "st-clair" },
  { name: "Trent University - Durham", country: "Canada", note: "Bachelor's Degrees in Business & Engineering. Admission open", logo: "trent" },
  { name: "Tokyo International University", country: "Japan", note: "Business Bachelor's & Master's Degree", logo: "tiu", official: true },
];

export const programmes = [
  {
    title: "Business Programmes",
    image: "/images/prog-business.webp",
    items: [
      "Master of Business Administration",
      "Master of Engineering - IT, Healthcare etc.",
      "Bachelor of Business Administration",
      "Digital International Business",
      "Bachelor of Engineering",
      "Efficient Supply Chain Management",
      "International Tourism Management",
      "Bachelor of Hospitality Management",
      "Bachelor of International Business and Sports Management",
    ],
    note: "Several degree programmes are available as per the student's academic background and career aspirations.",
  },
  {
    title: "Engineering",
    image: "/images/prog-engineering.webp",
    items: [
      "Engineering in Agri-Food",
      "Engineering in Automation",
      "Engineering in IT",
      "Engineering in Data Sciences",
      "Mechatronics",
      "Artificial Intelligence",
      "Mechanical Engineering",
    ],
  },
  {
    title: "MBBS & Nursing",
    image: "/images/prog-nursing.webp",
    items: ["Physiotherapy, Bachelor of Health Care", "Nursing, Bachelor of Health Care"],
  },
  {
    title: "Bachelor of Engineering & Technology",
    image: "/images/prog-eng-tech.webp",
    items: [
      "Bachelor of Engineering, Game Technologies",
      "Bachelor of Engineering, Bioproduct Technology",
      "Bachelor of Engineering, Water Technology and Sustainability",
      "Logistics, Bachelor of Engineering",
    ],
  },
  {
    title: "Humanities & Wellness Tourism",
    image: "/images/prog-humanities.webp",
    items: ["Bachelor's & Master's Degree in Humanities and Wellness Tourism", "PG Diploma in Global Business"],
  },
  {
    title: "Diploma in Finland",
    image: "/images/prog-diploma.webp",
    items: ["Cook", "Waiter / Waitress", "Mechanical Fitter", "Machinist", "Practical Nursing"],
  },
];

export type Post = {
  slug: string;
  title: string;
  image: string;
  date?: string;
  views: number;
  excerpt: string;
};

export const posts: Post[] = [
  {
    slug: "beyond-tuition-revenue-the-economic-contribution-of-international-students-to-finland-s-higher-education-system-2024-2025",
    title: "Beyond Tuition Revenue: The Economic Contribution of International Students to Finland's Higher Education System (2024–2025)",
    image: "/images/blog/economic-contribution.webp",
    date: "02 Jul",
    views: 299,
    excerpt:
      "International Education: An Investment in National Growth. The internationalisation of higher education has evolved far beyond academic exchange and cultural diplomacy. Today, it is a strategic driver of economic growth, innovation, workforce development, and global competitiveness.",
  },
  {
    slug: "india-s-40-quality-gap-in-dairy-a-usd-50-billion-opportunity-for-international-dairy-companies-2026",
    title: "India's 40% Quality Gap in Dairy: A USD 50+ Billion Opportunity for International Dairy Companies (2026)",
    image: "/images/blog/dairy-quality-gap.webp",
    date: "17 Jun",
    views: 390,
    excerpt:
      "Executive Summary. The infographic correctly identifies one of the largest untapped opportunities in the global dairy industry: India does not have a milk production gap; it has a quality dairy gap. India produced 247.87 million tonnes of milk in FY 2024-25, making it the world's largest milk producer.",
  },
  {
    slug: "opportunities-indian-d",
    title: "India Dairy Opportunity 2026",
    image: "/images/blog/india-dairy-2026.webp",
    date: "16 Jun",
    views: 324,
    excerpt:
      "A Market-Entry and Growth Proposal for International Milk Production Companies. Prepared by Restart Global Consulting for international dairy investors, including Valio and other global milk and dairy producers. India in 2026 should not be viewed only as a raw milk market.",
  },
  {
    slug: "impact-of-international-universities-campus-in-india",
    title: "Impact of International Universities Campus in India",
    image: "/images/blog/intl-campus-india.webp",
    date: "15 Jun",
    views: 460,
    excerpt:
      "Impact of the Entry of International Universities in India on the Study Abroad Ecosystem. India's higher education sector is witnessing one of the most significant transformations since liberalization under the National Education Policy (NEP) 2020.",
  },
  {
    slug: "why-destination-branding-matters-how-national-promotion-helps-recruitment-agents-attract-more-international-students",
    title: "Country Branding: Why Destination Branding Matters",
    image: "/images/blog/destination-branding.webp",
    date: "09 Jun",
    views: 381,
    excerpt:
      "How National Promotion Helps Recruitment Agents Attract More International Students. In today's highly competitive international education market, universities no longer compete only against other universities - they compete against entire countries.",
  },
  {
    slug: "the-magic-of-studying-in-finland-2",
    title: "The Magic of Studying in Finland",
    image: "/images/blog/magic-finland-2.webp",
    date: "03 Jun",
    views: 306,
    excerpt:
      "Why Indian Students Are Increasingly Choosing Finland Over Traditional European Destinations. A strategic investment in education, employability, and quality of life. For decades, Indian students have traditionally looked towards the United Kingdom, Germany…",
  },
  {
    slug: "study-at-haaga-helia-university-of-applied-sciences-finland",
    title: "Study at Haaga-Helia University of Applied Sciences, Finland",
    image: "/images/blog/haaga-helia.webp",
    date: "03 Jun",
    views: 282,
    excerpt:
      "A Practical, International, and Career-Focused Education for Indian Students. Choosing a university today is not simply about earning a degree. It is about developing professional competence and gaining international experience.",
  },
  {
    slug: "why-ambitious-indian-students-are-choosing-sein-joki-university-of-applied-sciences-seamk-finland",
    title: "Why Ambitious Indian Students Are Choosing Seinäjoki University of Applied Sciences (SeAMK), Finland",
    image: "/images/blog/seamk.webp",
    date: "03 Jun",
    views: 284,
    excerpt:
      "Choosing a university is one of the most consequential decisions a student will make. The right institution does more than award a degree - it shapes professional competence and expands international networks.",
  },
  {
    slug: "the-future-of-higher-education-partnerships-in-india",
    title: "The Future of Higher Education Partnerships in India",
    image: "/images/blog/future-partnerships.webp",
    date: "23 Jan",
    views: 788,
    excerpt:
      "India's higher education landscape, serving 40 million students in a $225 billion market poised to hit $300 billion by 2030, faces a defining moment for global integration. NEP 2020 enables top-500 foreign universities to establish campuses and launch dual degrees.",
  },
  {
    slug: "establish-your-university-representative-office-in-india-for-just-450-month",
    title: "Establish Your University Representative Office in India for Just €450/Month",
    image: "/images/blog/rep-office.webp",
    views: 805,
    excerpt:
      "Build presence. Boost admissions. Expand your university's reach by launching a dedicated university representative office in India, specifically targeting Delhi NCR students eager to pursue global education opportunities.",
  },
  {
    slug: "the-magic-of-studying-in-finland",
    title: "Best Study Destination in 2026",
    image: "/images/blog/magic-finland.webp",
    views: 1242,
    excerpt:
      "Discover the Magic of Studying in Finland: Study Abroad Admission 2026 for Indian Students. Consider study in Europe from India by choosing Finland - a country renowned for its innovation, natural beauty, and high quality of life.",
  },
  {
    slug: "study-in-tokyo-japan",
    title: "Study in Tokyo - Japan",
    image: "/images/blog/tokyo.webp",
    views: 1473,
    excerpt:
      "Tokyo International University (TIU) is home to over 1,700 international students, with a combined student body of over 7,000 students across 4 TIU campuses in the Tokyo Metropolitan area. TIU's E-Track Program offers degrees taught entirely in English.",
  },
  {
    slug: "why-should-you-study-abroad",
    title: "Why Should You Study Abroad?",
    image: "/images/blog/p2-why-should-you-study-abroad.webp",
    views: 1314,
    excerpt:
      "Why Studying Abroad Is One of the Best Decisions You Can Make. Studying abroad is more than just an academic choice: it's a life-changing experience.",
  },
  {
    slug: "study-in-the-magical-lapland-finland",
    title: "Study in the Magical Lapland, Finland",
    image: "/images/blog/p2-study-in-the-magical-lapland-finland.webp",
    views: 1043,
    excerpt:
      "Join one of our five international, high-quality Bachelor's degree programmes, designed with a focus on Arctic competence at Lapland University of Applied Sciences.",
  },
  {
    slug: "study-at-haaga-helia-uas-helsinki-finland",
    title: "Study at Haaga-Helia UAS, Helsinki, Finland",
    image: "/images/blog/p2-study-at-haaga-helia-uas-helsinki-finland.webp",
    views: 1120,
    excerpt:
      "At Haaga-Helia you can study to become an expert in business, tourism, hotel and restaurant management, journalism, information technology and more.",
  },
  {
    slug: "study-in-finland",
    title: "Study in Finland",
    image: "/images/blog/p2-study-in-finland.webp",
    views: 834,
    excerpt: "Get to know us better!",
  },
  {
    slug: "why-study-in-finland",
    title: "Why Study in Finland",
    image: "/images/blog/p2-why-study-in-finland.webp",
    views: 825,
    excerpt:
      "The Finnish education system is highly regarded worldwide, and degrees from Finnish institutions are well-respected in the global job market.",
  },
  {
    slug: "common-visa-mistakes-and-how-to-avoid-them",
    title: "Common Visa Mistakes (and How to Avoid Them)",
    image: "/images/blog/p2-common-visa-mistakes-and-how-to-avoid-them.webp",
    views: 1729,
    excerpt:
      "Common Visa Mistakes to Avoid for Study Abroad Admission: Essential Tips for Indian Students. Are you an Indian student preparing for study abroad?",
  },
];

export const destinations = [
  {
    country: "Finland",
    flags: ["Finland"],
    slug: "finland",
    image: "/images/finland-campus.webp",
    tagline: "Bachelor's and Master's degrees, Universities of Applied Sciences and vocational diplomas.",
    highlights: ["Bachelor's & Master's degrees", "Universities of Applied Sciences", "Vocational diplomas", "Application fee introduced for the 2026–27 intake"],
  },
  {
    country: "Ireland",
    flags: ["Ireland"],
    slug: "ireland",
    image: "/images/prog-humanities.webp",
    tagline: "Business, accounting and supply chain degrees.",
    highlights: ["Maynooth University: 96% employment rate", "University of Limerick: Business, Accounting, Supply Chain"],
  },
  {
    country: "Canada",
    flags: ["Canada"],
    slug: "canada",
    image: "/images/prog-eng-tech.webp",
    tagline: "Bachelor's degrees, college diplomas and post-graduate certificates.",
    highlights: ["Bachelor's in Business & Engineering", "Advanced College Diplomas", "Post-Graduate Certificates"],
  },
  {
    country: "Japan",
    flags: ["Japan"],
    slug: "japan",
    image: "/images/prog-business.webp",
    tagline: "English-taught degrees at Tokyo International University.",
    highlights: ["Tokyo International University: Official Partner", "E-Track: fully English-taught programmes", "Business Bachelor's & Master's"],
  },
  {
    country: "Europe & USA",
    flags: ["Europe", "USA"],
    slug: "europe-usa",
    image: "/images/students-group.webp",
    tagline: "Programme selection and application support beyond Finland.",
    highlights: ["Programme selection", "Eligibility assessment and application support", "Scholarship information"],
  },
];

// ---- For Students page (from besteducationabroad.in/for-students) ----
export const howBeaWorks = {
  title: "How BEA Works",
  tagline: "Transparent. Student-Centred. University Connected.",
  intro:
    "Best Education Abroad (BEA) works with selected international universities as an India-based recruitment and market-development partner, while also providing professional advisory and application-support services to students.",
  blocks: [
    {
      title: "Our University Relationships",
      text: "Where BEA represents a university for recruitment or market development, this relationship is clearly communicated.",
    },
    {
      title: "Our Student Services",
      text: "Students may choose paid services covering counselling, programme selection, application planning, document guidance and related support. Our fees are for professional services provided.",
    },
  ],
};

export const journeySupport = [
  "Choosing Your Ideal Course and University",
  "Personalised, Expert Guidance for Your Applications",
  "Targeted English Test Preparation for Europe",
  "Mastering Admission Interviews and Student Visa Process",
  "Scholarships, Funding Options, and Education Loans",
  "Support with Housing, Well-Being, and Settling in Europe",
];

export const successStories = [
  { name: "Rishpa", outcome: "Masters in Data Science", country: "Italy" },
  { name: "Sabnam Rai", outcome: "Post Graduate Diploma", country: "Finland" },
  { name: "Preety", outcome: "Post Graduate Diploma", country: "Finland" },
  { name: "Ranbir", outcome: "Spouse Residence Permit", country: "Finland" },
  { name: "Avleen", outcome: "Family Residence Permit", country: "Finland" },
  { name: "Mukesh Kumar", outcome: "B.Sc. Engineering", country: "Finland" },
  { name: "Deepika", outcome: "B.Sc. Engineering", country: "Finland" },
  { name: "Neetu Kaur", outcome: "MBA & PG Diploma", country: "Finland" },
  {
    name: "Gagandeep Kaur",
    outcome: "MBA & PG Diploma",
    country: "Finland",
    quote: "Education is the passport to the future, for tomorrow belongs to those who prepare for it today.",
    quoteBy: "Malcolm X",
  },
  { name: "Divanshu Verma", outcome: "BBA", country: "Finland" },
  { name: "Satpal Singh", outcome: "MBA & PG Diploma", country: "Finland" },
];

// ---- Destination page ----
export const destinationServices = [
  "Finnish Online Training",
  "Study Option Support",
  "Destination Country Support",
  "University Options Support",
  "University Application Processing Support",
  "Fee Payments / Banking",
  "Visa Application Processing",
  "Visa Approval",
  "Pre-Travel Support",
  "Post Landing Support",
  "Accommodation Assistance",
  "English IELTS Online",
];

// ---- Contact page ----
export const team = [
  { name: "Dhiraj", role: "Founder & Principal Consultant" },
  { name: "Heikki Varis", role: "Advisor, Immigration Finland" },
  { name: "Hillevi Ylitorvi", role: "Advisor, Healthcare & Industry Expert" },
  { name: "Arto", role: "Finland Expert" },
];
