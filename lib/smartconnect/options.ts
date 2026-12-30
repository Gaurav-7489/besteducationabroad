import { destinations, programmes, studentServices, team, universities, universityServices } from "../site";

/** Choices offered in the forms. All of them come from services and content already on the site. */
export const NOT_SURE = "Not sure yet";
export const OTHER_PROGRAMME = "Other / not sure";

export const countries = [...destinations.map((d) => d.country), "Europe (other)", "Another country", NOT_SURE];
export const programmeNames = [...programmes.map((p) => p.title), OTHER_PROGRAMME];
export const universityNames = [...universities.map((u) => u.name), "Another university", NOT_SURE];
export const counsellors = [...team.map((m) => m.name), "Anyone / not sure"];

export const degrees = ["Bachelor's degree", "Master's degree", "MBA", "Diploma or certificate", "Something else", NOT_SURE];
export const intakes = ["2026 intake", "2027 intake", "Later than 2027", NOT_SURE];
export const assistance = [
  ...studentServices,
  "Visa application processing",
  "Accommodation assistance",
  "English test preparation",
  "Education loans and funding",
  "Something else",
  NOT_SURE,
];
export const topics = [
  "University and programme selection",
  "Admissions and applications",
  "Scholarships and funding",
  "Visa planning",
  "Career strategy",
  "Something else",
  NOT_SURE,
];
export const methods = ["WhatsApp", "Phone call", "Email", "Any of these"];
export const qualifications = ["Class 12 / high school", "Diploma", "Bachelor's degree", "Master's degree", "Other / not sure"];
export const languageStatus = ["Test taken", "Test booked", "Preparing for a test", "Not started", NOT_SURE];
export const funding = ["Scholarship information", "Education loan guidance", "Scholarship and loan guidance", "Something else", NOT_SURE];
export const visaStages = ["Choosing a university", "Offer received", "Preparing documents", "Application submitted", "Something else", NOT_SURE];
export const visaNeeds = ["Documentation guidance", "Visa application processing", "Interview preparation", "Fee payments and banking", "Pre-travel support", "Something else", NOT_SURE];
export const partnershipInterests = [...universityServices, "Something else", NOT_SURE];
