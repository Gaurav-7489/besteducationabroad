import type { Scholarship } from "../types";
import { src } from "./sources";

const seamk = src("SeAMK: tuition fees", "https://www.seamk.fi/en/admissions/tuition-fees/");
const lapland = src("Lapland UAS: tuition fee", "https://lapinamk.fi/en/for-students/during-your-studies/study-guidelines-and-rules/tuition-fee-at-lapland-uas/");
const askDeadline = "No separate date confirmed";

export const scholarships: Scholarship[] = [
  {
    id: "tiu-reduction", name: "Tuition Reduction Scholarship", destination: "japan", institutions: ["tokyo-international-university"], by: "Tokyo International University", levels: ["bachelor"],
    amount: "30%, 50%, 80% or 100% of tuition, for up to four years", eligibility: "Decided on your application to the English Track.", deadline: "With your application",
    source: src("TIU E-Track: tuition", "https://www.tiu.ac.jp/etrack/admissions/tuition/"),
  },
  {
    id: "maeci", name: "Italian Government (MAECI) grant", destination: "italy", institutions: [], by: "Italian Ministry of Foreign Affairs", levels: ["master"],
    amount: "€10,800 in the 2026-27 call", eligibility: "Foreign students who meet the call's age, degree and language rules. Public universities.", deadline: "Next call not confirmed",
    source: src("Study in Italy", "https://studyinitaly.esteri.it/"),
  },
  {
    id: "dsu", name: "Regional right-to-study (DSU) support", destination: "italy", institutions: [], by: "Italian regions", levels: ["bachelor", "master"],
    amount: "Depends on the region and family income", eligibility: "Based on family income and assets, with documents to prove them.", deadline: "Set by each region every year",
    source: src("Universitaly", "https://www.universitaly.it/"),
  },
  {
    id: "seamk-early", name: "Early Bird discount", destination: "finland", institutions: ["seamk"], by: "SeAMK", levels: ["bachelor"],
    amount: "10% of the first year's tuition", saving: { percent: 10, when: "first" }, eligibility: "New students who pay by the early date SeAMK gives them.", deadline: "In your admission letter", source: seamk,
  },
  {
    id: "seamk-finnish", name: "Finnish language scholarship", destination: "finland", institutions: ["seamk"], by: "SeAMK", levels: ["bachelor"],
    amount: "€2,000 to €3,000, by Finnish level reached", eligibility: "Bachelor's students after the first year who pass a Finnish test at A1.3, A2.1 or intermediate YKI level.", deadline: askDeadline, source: seamk,
  },
  {
    id: "lapland-early", name: "Early Bird scholarship", destination: "finland", institutions: ["lapland-amk"], by: "Lapland UAS", levels: ["bachelor"],
    amount: "20% (€1,900) off the first year", saving: { percent: 20, when: "first" }, eligibility: "New students who accept their place, register as attending and pay within two weeks of the acceptance result.", deadline: "Two weeks after the result", source: lapland,
  },
  {
    id: "lapland-finnish", name: "Finnish language and progress scholarship", destination: "finland", institutions: ["lapland-amk"], by: "Lapland UAS", levels: ["bachelor"],
    amount: "20% (€1,900) in the second and third year", eligibility: "60 credits a year, plus Finnish courses at level A1.3, then A2.2.", deadline: "After each study year", source: lapland,
  },
  {
    id: "humak-progress", name: "Study progress discount", destination: "finland", institutions: ["humak"], by: "Humak", levels: ["bachelor"],
    amount: "30% off the next year's tuition", saving: { percent: 30, when: "later" }, eligibility: "Students who complete 60 ECTS credits in the year.", deadline: "After each study year",
    source: src("Humak: tuition fees", "https://www.humak.fi/en/tuition-fees/"),
  },
  {
    id: "abo-early", name: "Early commitment discount", destination: "finland", institutions: ["abo-akademi"], by: "Åbo Akademi University", levels: ["master"],
    amount: "€4,000 off in the first and second year", saving: { amount: 4000, when: "first-two" }, eligibility: "Master's students who start in autumn 2026 or later and meet the conditions.", deadline: "In your admission letter",
    source: src("Åbo Akademi: scholarships for Master's students", "https://www.abo.fi/en/study/apply/international-master-programmes/scholarship-programme-for-master-students/"),
  },
  {
    id: "oulu-waiver", name: "Tuition fee waiver", destination: "finland", institutions: ["university-of-oulu"], by: "University of Oulu", levels: ["master"],
    amount: "10% to 40% from the second year", eligibility: "Students who complete 60 ECTS credits in the year.", deadline: "After each study year",
    source: src("University of Oulu: tuition fees and scholarships", "https://www.oulu.fi/en/apply/how-apply/university-oulu-tuition-fees-and-scholarships-for-international-applicants"),
  },
  {
    id: "helsinki-waiver", name: "Tuition fee grants", destination: "finland", institutions: ["helsinki-university"], by: "University of Helsinki", levels: ["master"],
    amount: "50% or 100% of tuition", eligibility: "Fee-paying Master's applicants. Confirm the scheme for your intake.", deadline: "With your application",
    source: src("University of Helsinki: tuition fees and scholarships", "https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme"),
  },
  {
    id: "algoma-chancellor", name: "Chancellor's Award", destination: "canada", institutions: ["algoma"], by: "Algoma University", levels: ["bachelor"],
    amount: "CAD 5,000 per academic year", eligibility: "International students coming from secondary school with high marks.", deadline: askDeadline,
    source: src("Algoma University: international scholarships", "https://algomau.ca/students/awards-scholarships/entrance-awards/international-scholarships/"),
  },
];
