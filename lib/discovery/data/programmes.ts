import type { FieldKey, Level, Programme, Source } from "../types";
import { src } from "./sources";

const seamk = src("SeAMK: Bachelor's degree programmes", "https://www.seamk.fi/en/studies/bachelor-degree-programmes/");
const lapland = src("Lapland UAS: Bachelor's degrees", "https://lapinamk.fi/en/studies/bachelors-degrees/");
const humak = src("Humak: Adventure and Outdoor Education", "https://www.humak.fi/en/education/bachelor-of-humanities-community-educator-adventure-and-outdoor-education/");
const xamk = src("Xamk: education and degrees", "https://www.xamk.fi/en/education-and-degrees/");
const haagaTourism = src("Haaga-Helia: Hospitality and Tourism Experience Management", "https://www.haaga-helia.fi/en/bachelor/degree-programme-hospitality-and-tourism-experience-management");
const haagaEvents = src("Haaga-Helia: Sustainable Tourism and Event Management", "https://www.haaga-helia.fi/en/bachelor/degree-programme-sustainable-tourism-and-event-management");
const haaga = (page: string) => src("Haaga-Helia: programme page", `https://www.haaga-helia.fi/en/bachelor/degree-programme-${page}`);
const centria = src("Centria: how to apply", "https://net.centria.fi/en/education/how-to-apply/how-to-apply-for-bachelors/");
const abo = src("Åbo Akademi: international Master's programmes", "https://www.abo.fi/en/study/apply/international-master-programmes/");
const tiu = src("TIU E-Track: tuition", "https://www.tiu.ac.jp/etrack/admissions/tuition/");

type Extra = Partial<Pick<Programme, "years" | "credits" | "city" | "note">>;
const official = (institution: string, title: string, level: Level, field: FieldKey, source: Source, extra: Extra = {}): Programme => ({ id: idOf(institution, title), institution, title, level, field, status: "official", source, ...extra });
const bea = (institution: string, title: string, level: Level, field: FieldKey, extra: Extra = {}): Programme => ({ id: idOf(institution, title), institution, title, level, field, status: "bea", ...extra });
const idOf = (institution: string, title: string) => `${institution}--${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

export const programmes: Programme[] = [
  bea("up-level", "Professional Master's", "master", "business", { years: 1, note: "One-year professional programme. Ask BEA for the subjects on offer." }),

  official("tokyo-international-university", "Business Economics", "bachelor", "business", tiu),
  official("tokyo-international-university", "International Relations", "bachelor", "other", tiu),
  official("tokyo-international-university", "Digital Business and Innovation", "bachelor", "business", tiu),
  official("tokyo-international-university", "Data Science and AI", "bachelor", "computing", tiu),
  bea("tokyo-international-university", "Business Master's", "master", "business", { years: 2 }),

  bea("haaga-helia", "Adventure and Wellbeing Tourism", "bachelor", "tourism", { note: "Focus area BEA recommends. Confirm the exact degree title before you apply." }),
  official("haaga-helia", "Hospitality and Tourism Experience Management", "bachelor", "tourism", haagaTourism, { credits: 210, years: 3.5, city: "Helsinki" }),
  official("haaga-helia", "Sustainable Tourism and Event Management", "bachelor", "tourism", haagaEvents, { credits: 210, years: 3.5, city: "Porvoo" }),
  official("haaga-helia", "Strategic Hospitality Management", "bachelor", "tourism", haaga("strategic-hospitality-management"), { credits: 210, years: 3.5 }),
  official("haaga-helia", "Aviation Business", "bachelor", "business", haaga("aviation-business"), { credits: 210, years: 3.5, city: "Porvoo" }),
  official("haaga-helia", "International Business", "bachelor", "business", haaga("international-business")),
  official("haaga-helia", "Digital Business Innovations", "bachelor", "computing", haaga("digital-business-innovations")),

  official("seamk", "International Business", "bachelor", "business", seamk, { credits: 210, years: 3.5 }),
  official("seamk", "Automation Engineering", "bachelor", "automation", seamk, { credits: 240, years: 4 }),
  official("seamk", "Sustainable Food Processing", "bachelor", "environment", seamk, { credits: 240, years: 4 }),
  official("seamk", "Nursing", "bachelor", "health", seamk, { credits: 210, years: 3.5, note: "Taught in English and Finnish." }),
  official("seamk", "Hospitality Management", "bachelor", "tourism", seamk, { credits: 210, years: 3.5 }),

  official("lapland-amk", "Business Administration", "bachelor", "business", lapland, { note: "Includes International Sport Business Management." }),
  official("lapland-amk", "Machine Learning and Data Engineering", "bachelor", "computing", lapland),
  official("lapland-amk", "Nursing", "bachelor", "health", lapland, { city: "Kemi", note: "Has its own application and an entrance exam." }),
  official("lapland-amk", "Hospitality Management (Tourism)", "bachelor", "tourism", lapland),
  official("lapland-amk", "Northern Outdoor Sports and Guidance", "bachelor", "tourism", lapland),

  official("humak", "Adventure and Outdoor Education", "bachelor", "tourism", humak, { credits: 210, years: 3.5, city: "Helsinki", note: "Bachelor of Humanities, Community Educator." }),

  official("xamk", "Game Technologies", "bachelor", "computing", xamk),
  official("xamk", "Information Technology", "bachelor", "computing", xamk, { city: "Mikkeli" }),
  official("xamk", "Environmental Engineering", "bachelor", "environment", xamk, { city: "Mikkeli" }),
  official("xamk", "Digital International Business", "bachelor", "business", xamk, { years: 3.5, city: "Kouvola" }),
  official("xamk", "Physiotherapy", "bachelor", "health", xamk, { years: 3.5, city: "Savonlinna" }),
  official("xamk", "Nursing", "bachelor", "health", xamk, { city: "Kotka, Mikkeli or Savonlinna" }),
  bea("xamk", "Engineering Automation", "bachelor", "automation"),

  bea("university-of-oulu", "Business Bachelor's Degree", "bachelor", "business"),
  bea("university-of-oulu", "Business Master's Degree", "master", "business"),

  official("abo-akademi", "Information Technology", "master", "computing", abo),
  official("abo-akademi", "Sustainable Chemical and Process Engineering", "master", "engineering", abo),
  official("abo-akademi", "Biomedical Imaging", "master", "health", abo, { note: "Has an interview." }),
  official("abo-akademi", "International Law and Human Rights", "master", "other", abo),
  bea("abo-akademi", "Business Master's Degree", "master", "business"),

  bea("karelia", "Social and Health Care", "bachelor", "health"),

  official("centria", "International Business", "bachelor", "business", centria),
  official("centria", "Business Management and Marketing", "bachelor", "business", centria),
  official("centria", "Business Analytics", "bachelor", "business", centria),
  official("centria", "Information Technology", "bachelor", "computing", centria),
  official("centria", "Chemical Engineering", "bachelor", "engineering", centria),

  bea("yorkville", "Bachelor of Business Administration", "bachelor", "business"),
  bea("algoma", "Business Bachelor's Degree", "bachelor", "business"),
  bea("conestoga", "Animation, Advanced College Diploma", "diploma", "other"),
  bea("st-clair", "Human Resource Management, Post-Graduate Certificate", "diploma", "business", { years: 1 }),
  bea("trent", "Business Bachelor's Degree", "bachelor", "business"),
  bea("trent", "Engineering Bachelor's Degree", "bachelor", "engineering"),
  bea("maynooth", "Business Bachelor's Degree", "bachelor", "business"),
  bea("maynooth", "Computer Science Bachelor's Degree", "bachelor", "computing"),
  bea("limerick", "Bachelor of Business Administration", "bachelor", "business"),
  bea("limerick", "Accounting", "bachelor", "business"),
  bea("limerick", "Supply Chain", "bachelor", "business"),
];

export const findProgramme = (id: string) => programmes.find((p) => p.id === id);
export const programmesOf = (institution: string) => programmes.filter((p) => p.institution === institution);
