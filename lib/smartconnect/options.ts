import { programmes, studentServices, team, universities, universityServices } from "../site";

/** Choices offered in the forms. All of them come from services and content already on the site. */
export const NOT_SURE = "Not sure yet";
export const OTHER_PROGRAMME = "Other / not sure";

export const countries = ["Finland", "Ireland", "Canada", "Japan", "Europe (other)", "USA", NOT_SURE];
export const programmeNames = [...programmes.map((p) => p.title), OTHER_PROGRAMME];
export const universityNames = universities.map((u) => u.name);
export const counsellors = team.map((m) => m.name);

export const degrees = ["Bachelor's degree", "Master's degree", "MBA", "Diploma or certificate", NOT_SURE];
export const intakes = ["2026 intake", "2027 intake", "Later than 2027", NOT_SURE];
export const assistance = [
  ...studentServices,
  "Visa application processing",
  "Accommodation assistance",
  "English test preparation",
  "Education loans and funding",
];
export const topics = [
  "University and programme selection",
  "Admissions and applications",
  "Scholarships and funding",
  "Visa planning",
  "Career strategy",
  "Something else",
];
export const times = ["Morning", "Afternoon", "Evening", "Any time"];
export const methods = ["WhatsApp", "Phone call", "Email"];
export const qualifications = ["Class 12 / high school", "Diploma", "Bachelor's degree", "Master's degree", "Other"];
export const languageStatus = ["Test taken", "Test booked", "Preparing for a test", "Not started"];
export const funding = ["Scholarship information", "Education loan guidance", "Scholarship and loan guidance", NOT_SURE];
export const visaStages = ["Choosing a university", "Offer received", "Preparing documents", "Application submitted"];
export const visaNeeds = ["Documentation guidance", "Visa application processing", "Interview preparation", "Fee payments and banking", "Pre-travel support"];
export const partnershipInterests = universityServices;
