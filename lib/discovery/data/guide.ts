import type { Level, UniversityDetails } from "../types";

/** Institutions from BEA's Universities & Programme Fee Guide 2026-2027. Fees are as printed there. */
const guide = (city: string | undefined, about: string, photo: string, alt: string, facts: [label: string, value: string][]): UniversityDetails => ({
  city, about, fromGuide: true, photo: { src: photo, alt }, facts: facts.map(([label, value]) => ({ label, value })),
});
const d = "/images/destinations";
const fee = "Application fee";

export const guideDetails: Record<string, UniversityDetails> = {
  "tio-business-school": guide(undefined, "A business school in the Netherlands with a foundation route into its degrees.", `${d}/netherlands.webp`, "The Netherlands", [["Foundation", "€12,475"], ["Bachelor's", "€24,950 a year"], ["Master's", "€26,950 a year"], [fee, "€250"]]),
  "riga-nordic": guide("Riga", "Bachelor's and Master's degrees in Riga, with your first year of accommodation in the fee.", `${d}/latvia.webp`, "Riga, Latvia", [["Bachelor's", "€7,490 a year, first-year accommodation included"], ["Master's", "€7,890 a year, first-year accommodation included"], [fee, "€250"]]),
  "gatebridge-eurasia": guide(undefined, "Study options in Germany. Ask BEA which programmes are open.", `${d}/germany.webp`, "Germany", [["Tuition", "€12,000"]]),
  "mb-university": guide(undefined, "Degrees in Serbia, with a Serbian language foundation year.", `${d}/serbia.svg`, "Illustration of a fortress above a river in Serbia", [["Foundation", "€5,500 a year"], ["Bachelor's", "€6,500 a year"], ["Master's", "€7,500 a year"]]),
  "uclan-cyprus": guide(undefined, "Foundation, Bachelor's and Master's study in Cyprus.", `${d}/cyprus.svg`, "Illustration of the coast of Cyprus", [["Foundation", "€5,500"], ["Bachelor's", "€6,500 for the first year"], ["Master's", "€7,500"], ["Scholarship", "Up to 50% from the second year"], [fee, "None"]]),
  "eec-itis": guide(undefined, "Tourism and hospitality study in Malta, from diploma to BA.", `${d}/malta.svg`, "Illustration of a harbour in Malta", [["Tuition", "€6,500, payable after visa approval"], [fee, "€200"]]),
  avanza: guide(undefined, "One-year career diplomas in Malta and a pathway to an MBA.", `${d}/malta.svg`, "Illustration of a harbour in Malta", [["Diplomas", "$7,500"], ["MBA pathway", "$12,000"], [fee, "€250"]]),
  gruni: guide(undefined, "Medicine, dentistry, nursing and technology in Georgia.", `${d}/georgia.webp`, "Georgia", [["MBBS", "$5,200"], ["Dental", "$4,500"], ["Nursing", "$3,840"]]),
  ciu: guide(undefined, "Medicine, dentistry, nursing, IT and business in Georgia.", `${d}/georgia.webp`, "Georgia", [["MBBS", "$6,000"], ["Dental", "$5,000"], ["Nursing", "$3,300"]]),
  semey: guide("Semey", "Medicine and nursing in Kazakhstan.", `${d}/kazakhstan.svg`, "Illustration of the Kazakh steppe and mountains", [["MBBS", "$4,916"], ["Nursing", "$3,000 in the first year, then $2,500"]]),
  "moscow-state": guide("Moscow", "A preparatory year in Moscow with Russian language.", `${d}/russia.webp`, "Saint Basil's Cathedral, Moscow", [["Total fee", "$4,500, including visa processing"]]),
  "vibe-education": guide("Dubai", "Level 4 and Level 5 programmes in Dubai, regular or fast track.", `${d}/uae.webp`, "Dubai skyline", [["Level 4 or 5", "$4,750 each"], ["Fast track", "$6,050 for both levels"], ["Student visa", "$1,500 for one year"]]),
  "bpg-ortus": guide(undefined, "One-year business and hospitality programmes in Mauritius.", `${d}/mauritius.webp`, "Mauritius", [["Tuition", "$3,500 to $4,200"], ["Payment", "Balance after your visa (BPG and Ortus)"]]),
  "uow-kdu-penang": guide("Penang", "Hospitality and tourism management in Penang.", `${d}/malaysia.webp`, "Kuala Lumpur, Malaysia", [["Tuition", "MYR 24,780"], ["Payment", "MYR 1,500 first, the rest after visa approval"]]),
  imsc: guide("Singapore", "A route from Basic to Advanced Diploma in the restaurant business.", `${d}/singapore.webp`, "Marina Bay, Singapore", [["Tuition", "SGD 4,458 (special fee)"]]),
};

const degrees = { foundation: "\nFoundation Programme\n", bachelor: "\nBachelor's programmes | Ask BEA for subjects\n", master: "\nMaster's programmes | Ask BEA for subjects\n" };

export const guideCourses: Record<string, Partial<Record<Level, string>>> = {
  "tio-business-school": degrees,
  "riga-nordic": { bachelor: degrees.bachelor, master: degrees.master },
  "mb-university": { ...degrees, foundation: "\nSerbian Language Programme (Foundation) | 1 year\n" },
  "uclan-cyprus": degrees,
  "eec-itis": { bachelor: "\nTourism (BA) | 3 years\n", diploma: "\nTourism, Level 5 Diploma | 1 year\nTourism, Level 6 Diploma | 2 years\n" },
  avanza: {
    master: "\nMBA Pathway (Diploma and MBA Top-up) | 18 months\n",
    diploma: `
Business and Management, Level 5 HND | 1 year
Business Management, Level 7 | 1 year
Early Years Development, Education and Care, Level 4 | 1 year, female applicants only
Hospitality Management, Level 5 HND | 1 year
Human Resource (HR) Management, Level 5 | 1 year
Sports Management, Level 5 HND | 1 year
` },
  gruni: { bachelor: "\nMedicine (MBBS) | 6 years\nDentistry (Dental) | 5 years\nNursing | 4 years\nArtificial Intelligence and Programming | 3 years\n", master: "\nSustainable Business Management | MSc, 2 years\nSustainable Business Transformation | MSc, 1 year\n", doctorate: "\nPhD | 3 years, $6,000 a year\n" },
  ciu: { bachelor: "\nMedicine (MBBS) | 6 years\nDentistry (Dental, DDM) | 5 years\nNursing | 4 years\nInformation Technology (IT) | 4 years\nBusiness Administration (BBA) | 3 years\n", master: "\nGlobal Politics and Security | 2 years\n" },
  semey: { bachelor: "\nMedicine (MBBS) | 6 years\nNursing | 4 years\n" },
  "moscow-state": { foundation: "\nFoundation and Russian Language Programme | 1 academic year\n" },
  "vibe-education": { diploma: "\nLevel 4 programme | Regular track\nLevel 5 programme | Regular track\nLevel 4 and Level 5 | Fast track\n" },
  "bpg-ortus": { diploma: "\nBusiness Management, Level 4 | BPG, 1 year\nHospitality Management, Level 3 | Ortus, 1 year\nHospitality and Tourism, OTHM Level 4 | Star Business School, 1 year\n" },
  "uow-kdu-penang": { diploma: "\nHospitality and Tourism Management | Advanced Diploma\n" },
  imsc: { diploma: "\nRestaurant Entrepreneurship | Basic Diploma to Advanced Diploma\n" },
};
