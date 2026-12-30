import { destinations, universities } from "../../site";
import type { Institution, Window } from "../types";
import { src, studyInFinlandApply } from "./sources";

type Details = Omit<Institution, "slug" | "name" | "country" | "destination" | "relation" | "note" | "logo">;

const jointJanuary: Window = { name: "Joint application, autumn 2027 start", from: "2027-01-07", to: "2027-01-21", source: studyInFinlandApply };

const seamkFees = src("SeAMK: tuition fees", "https://www.seamk.fi/en/admissions/tuition-fees/");
const seamkApply = src("SeAMK: how to apply", "https://www.seamk.fi/en/admissions/how-to-apply-to-seamk/");
const haagaRolling = src("Haaga-Helia: rolling admission", "https://www.haaga-helia.fi/en/apply/rolling-admission-bachelors-studies");
const centriaApply = src("Centria: how to apply", "https://net.centria.fi/en/education/how-to-apply/how-to-apply-for-bachelors/");
const tiuFees = src("TIU E-Track: tuition", "https://www.tiu.ac.jp/etrack/admissions/tuition/");
const oulu = src("University of Oulu: tuition fees and scholarships", "https://www.oulu.fi/en/apply/how-apply/university-oulu-tuition-fees-and-scholarships-for-international-applicants");
const aboApply = src("Åbo Akademi: application process", "https://www.abo.fi/en/study/apply/international-master-programmes/application-process/");
const helsinkiFees = src("University of Helsinki: tuition fees", "https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme");
const maynoothFees = src("Maynooth University: international fees", "https://www.maynoothuniversity.ie/international");
const limerickFees = src("University of Limerick: fees", "https://www.ul.ie/fees");

/** BEA's own institutions. Names, order and notes come from lib/site.ts. */
const details: Record<string, Details> = {
  "up-level": {
    kind: "Professional institute", levels: ["master"], fields: ["business"],
    about: "A private institute in Italy that BEA lists for one-year professional Master's programmes. Ask BEA for the current programme list, fees and the type of award before you decide.",
    fees: [], rules: [], windows: [],
  },
  "tokyo-international-university": {
    kind: "University", city: "Tokyo", website: "https://www.tiu.ac.jp/etrack/", levels: ["bachelor", "master"], fields: ["business", "computing", "other"],
    about: "TIU's English Track (E-Track) teaches full degrees in English, so Japanese isn't required to start.",
    fees: [
      { level: "bachelor", label: "Business Economics, International Relations", amount: 1100000, currency: "JPY", note: "Tuition only. First-year total ¥1,670,000 with enrolment and operations fees.", source: tiuFees },
      { level: "bachelor", label: "Digital Business and Innovation", amount: 1300000, currency: "JPY", note: "Tuition only. First-year total ¥1,870,000.", source: tiuFees },
      { level: "bachelor", label: "Data Science and AI", amount: 1400000, currency: "JPY", note: "Tuition only. First-year total ¥1,970,000.", source: tiuFees },
    ],
    feeNote: "The two-year Master's is published as ¥3,090,000 in total.",
    rules: [{
      level: "bachelor", needs: "class12", text: "Twelve years of school education from a recognised system.", ielts: 6,
      englishText: "The newest first-year guideline lists IELTS Academic 6.0 overall; older ones listed 5.5. Check the guideline for your intake.",
      alsoAsked: ["Interview or essay, depending on the application route"],
      source: src("TIU E-Track: first-year guidelines", "https://www.tiu.ac.jp/etrack/wp-content/uploads/application_guideline_for_first_year.pdf"),
    }],
    windows: [],
  },
  "haaga-helia": {
    kind: "University of applied sciences", city: "Helsinki and Porvoo", website: "https://www.haaga-helia.fi/en", levels: ["bachelor", "master"], fields: ["tourism", "business", "computing"],
    about: "A business-focused university of applied sciences in the Helsinki region, known for tourism, hospitality and business degrees.",
    fees: [{ level: "bachelor", amount: 11000, currency: "EUR", source: src("Haaga-Helia: International Business", "https://www.haaga-helia.fi/en/bachelor/degree-programme-international-business") }],
    rules: [{
      level: "bachelor", needs: "class12", text: "Completed upper secondary education. Rolling admission selects by SAT score or by certificate.",
      englishText: "Proof depends on the route. No separate English certificate is needed on the SAT route.",
      alsoAsked: ["A SAT score, unless your certificate is accepted for certificate-based selection"], source: haagaRolling,
    }],
    windows: [{ name: "Rolling admission, August 2027 start", from: "2026-10-30", to: "2027-05-12", source: haagaRolling }],
  },
  seamk: {
    kind: "University of applied sciences", city: "Seinäjoki", website: "https://www.seamk.fi/en/", levels: ["bachelor", "master"], fields: ["business", "engineering", "automation", "health", "tourism", "environment"],
    about: "Seinäjoki University of Applied Sciences, in western Finland, teaches English-taught Bachelor's degrees in business, automation, food processing, nursing and hospitality.",
    fees: [{ level: "bachelor", amount: 9500, currency: "EUR", source: seamkFees }, { level: "master", amount: 11500, currency: "EUR", source: seamkFees }],
    rules: [{
      level: "bachelor", needs: "class12", text: "A secondary certificate that gives access to higher education in your country.",
      englishText: "IELTS, TOEFL or another accepted proof of English.", alsoAsked: ["Online interview"], source: seamkApply,
    }],
    windows: [{ ...jointJanuary, source: seamkApply }],
  },
  "lapland-amk": {
    kind: "University of applied sciences", city: "Rovaniemi, Kemi and Tornio", website: "https://lapinamk.fi/en/", levels: ["bachelor"], fields: ["business", "computing", "health", "tourism", "other"],
    about: "Lapland University of Applied Sciences teaches English-taught Bachelor's degrees with an Arctic focus, in northern Finland.",
    fees: [{ level: "bachelor", amount: 9500, currency: "EUR", source: src("Lapland UAS: tuition fee", "https://lapinamk.fi/en/for-students/during-your-studies/study-guidelines-and-rules/tuition-fee-at-lapland-uas/") }],
    rules: [], windows: [jointJanuary],
  },
  humak: {
    kind: "University of applied sciences", city: "Helsinki", website: "https://www.humak.fi/en/", levels: ["bachelor"], fields: ["tourism", "other"],
    about: "Humak University of Applied Sciences teaches community education, with an English-taught degree in adventure and outdoor education.",
    fees: [{ level: "bachelor", amount: 12500, currency: "EUR", source: src("Humak: Adventure and Outdoor Education", "https://www.humak.fi/en/education/bachelor-of-humanities-community-educator-adventure-and-outdoor-education/") }],
    rules: [], windows: [jointJanuary],
  },
  xamk: {
    kind: "University of applied sciences", city: "Kotka, Kouvola, Mikkeli and Savonlinna", website: "https://www.xamk.fi/en/", levels: ["bachelor", "master"], fields: ["computing", "engineering", "environment", "business", "health"],
    about: "South-Eastern Finland University of Applied Sciences has four campuses and English-taught degrees from game technologies to physiotherapy.",
    fees: [
      { level: "bachelor", amount: 10700, currency: "EUR", source: src("Xamk: tuition fees", "https://www.xamk.fi/tuition-fees") },
      { level: "master", amount: 13500, currency: "EUR", source: src("Xamk: tuition fees", "https://www.xamk.fi/tuition-fees") },
    ],
    rules: [{
      level: "bachelor", needs: "class12", text: "Completed upper secondary education that gives access to higher education.",
      ielts: 6, englishText: "Rolling admission asks for IELTS Academic 6.0 overall or another accepted test.", alsoAsked: ["The selection method of the round you apply in"],
      source: src("Xamk: rolling admission", "https://www.xamk.fi/en/education-and-degrees/applying/rolling-admission/"),
    }],
    windows: [jointJanuary],
  },
  "university-of-oulu": {
    kind: "University", city: "Oulu", website: "https://www.oulu.fi/en", levels: ["bachelor", "master"], fields: ["business", "computing", "engineering", "environment", "health"],
    about: "A multidisciplinary research university in northern Finland.",
    fees: [{ level: "master", amount: 8500, max: 14000, currency: "EUR", note: "Depends on the programme.", source: oulu }],
    rules: [{
      level: "master", needs: "bachelor", text: "A Bachelor's degree of at least three years of full-time study (180 ECTS) that gives access to Master's studies.", ielts: 6.5,
      englishText: "IELTS Academic 6.5 overall, with at least 6.0 in each section.", alsoAsked: ["Subject requirements of the programme"],
      source: src("University of Oulu: language requirements", "https://www.oulu.fi/en/apply/how-apply/applying-masters-programmes/language-requirements-for-masters-degrees"),
    }],
    windows: [],
  },
  "abo-akademi": {
    kind: "University", city: "Turku and Vaasa", website: "https://www.abo.fi/en/", levels: ["bachelor", "master"], fields: ["business", "computing", "engineering", "health", "other"],
    about: "Finland's Swedish-language university, with international Master's programmes taught in English.",
    fees: [{ level: "master", amount: 12000, currency: "EUR", source: src("Åbo Akademi: scholarships for Master's students", "https://www.abo.fi/en/study/apply/international-master-programmes/scholarship-programme-for-master-students/") }],
    rules: [{
      level: "master", needs: "bachelor", text: "A degree in a relevant field of at least three years of full-time study (180 ECTS), finished by 31 July 2027.",
      englishText: "An accepted English test. The minimum score is on Åbo Akademi's language page.", alsoAsked: ["Extra selection steps for some programmes"], source: aboApply,
    }],
    windows: [{ name: "Master's application, August 2027 start", from: "2027-01-07", to: "2027-01-21", source: aboApply }],
  },
  karelia: {
    kind: "University of applied sciences", city: "Joensuu", website: "https://www.karelia.fi/en/", levels: ["bachelor"], fields: ["business", "health"],
    about: "A university of applied sciences in Joensuu, eastern Finland.",
    fees: [{ level: "bachelor", amount: 9000, currency: "EUR", note: "Published for the January 2027 intake.", source: src("Karelia: January 2027 intake", "https://www.karelia.fi/en/application-period-bachelors-degrees-january-2027-intake/") }],
    rules: [], windows: [],
  },
  diaconia: {
    kind: "University of applied sciences", city: "Helsinki", website: "https://www.diak.fi/en/", levels: ["bachelor"], fields: ["health", "other"],
    about: "Diaconia University of Applied Sciences (Diak) specialises in health care, social services and interpreting.",
    fees: [{ level: "bachelor", amount: 10500, currency: "EUR", note: "From 1 August 2027.", source: src("Diak: admissions questions", "https://www.diak.fi/en/education-and-learning/how-to-apply/faq-admissions/") }],
    rules: [], windows: [],
  },
  "helsinki-university": {
    kind: "University", city: "Helsinki", website: "https://www.helsinki.fi/en", levels: ["bachelor", "master"], fields: ["computing", "health", "environment", "other"],
    about: "Finland's oldest and largest university, with international Master's programmes in English.",
    fees: [{ level: "master", amount: 13000, max: 18000, currency: "EUR", note: "Depends on the programme. Confirm the figure for your intake.", source: helsinkiFees }],
    rules: [], windows: [],
  },
  centria: {
    kind: "University of applied sciences", city: "Kokkola", website: "https://net.centria.fi/en/", levels: ["bachelor", "master"], fields: ["business", "computing", "engineering"],
    about: "A small, international university of applied sciences on Finland's west coast.",
    fees: [{ level: "bachelor", amount: 9500, currency: "EUR", note: "Autumn 2027 start.", source: src("Centria: funding your studies", "https://net.centria.fi/en/education/how-to-apply/funding-your-studies/bachelors-degree-programmes/") }],
    rules: [{
      level: "bachelor", needs: "class12", text: "A qualification that gives access to university in your country. Final-year students can apply and finish before studies begin.",
      englishText: "IELTS, TOEFL, PTE, Cambridge or qualifying earlier studies.", alsoAsked: ["On the SAT route: at least 500 in reading and writing, and 500 in mathematics"], source: centriaApply,
    }],
    windows: [
      { name: "Rolling admission, autumn 2027 start", from: "2026-10-30", to: "2027-05-31", source: centriaApply },
      { ...jointJanuary, source: centriaApply },
    ],
  },
  yorkville: {
    kind: "University", website: "https://www.yorkvilleu.ca", levels: ["bachelor"], fields: ["business"],
    about: "A private Canadian university with a Bachelor of Business Administration.",
    fees: [], feeNote: "Only the fee for the online degree is published clearly. Ask BEA for the on-campus fee.", rules: [], windows: [],
  },
  algoma: {
    kind: "University", city: "Sault Ste. Marie and Brampton", website: "https://algomau.ca", levels: ["bachelor"], fields: ["business", "computing"],
    about: "A public university in Ontario with small classes and campuses in Sault Ste. Marie and Brampton.",
    fees: [{ level: "bachelor", amount: 22601, currency: "CAD", note: "Two terms, autumn 2026 and winter 2027, before other fees.", source: src("Algoma University: tuition and fees", "https://algomau.ca/students/student-accounts/tuition-residence-fees/") }],
    rules: [], windows: [],
  },
  conestoga: {
    kind: "College", city: "Kitchener", website: "https://www.conestogac.on.ca", levels: ["diploma", "bachelor"], fields: ["other", "computing"],
    about: "An Ontario college with career-focused diplomas, including animation.",
    fees: [{ level: "diploma", label: "2D Animation", amount: 15477, currency: "CAD", note: "Tuition for two terms, 2026-27.", source: src("Conestoga: animation", "https://www.conestogac.on.ca/fulltime/animation/description") }],
    rules: [], windows: [],
  },
  "st-clair": {
    kind: "College", city: "Windsor", website: "https://www.stclaircollege.ca", levels: ["diploma"], fields: ["business"],
    about: "An Ontario college in Windsor with one-year graduate certificates.",
    fees: [],
    rules: [{
      level: "diploma", needs: "diploma-or-degree", text: "For the graduate certificate: a two or three-year college diploma or a university degree.",
      englishText: "An accepted English test. The minimum score isn't confirmed here.",
      source: src("St. Clair College: Human Resources Management", "https://stclaircollege.ca/programs/human-resources-management"),
    }],
    windows: [],
  },
  trent: {
    kind: "University", city: "Oshawa (Durham)", website: "https://www.trentu.ca", levels: ["bachelor"], fields: ["business", "engineering", "computing"],
    about: "Trent University's Durham campus in the Greater Toronto Area.",
    fees: [{ level: "bachelor", amount: 35000, currency: "CAD", note: "General programmes, 2026-27. Other fees are about CAD 3,000.", source: src("Trent University: international tuition", "https://www.trentu.ca/international/node/88") }],
    rules: [], windows: [],
  },
  maynooth: {
    kind: "University", city: "Maynooth", website: "https://www.maynoothuniversity.ie", levels: ["bachelor", "master"], fields: ["business", "computing", "other"],
    about: "A public university in a university town near Dublin.",
    fees: [
      { level: "bachelor", label: "Arts", amount: 16500, currency: "EUR", note: "2026-27.", source: maynoothFees },
      { level: "bachelor", label: "Business", amount: 17000, currency: "EUR", note: "2026-27.", source: maynoothFees },
      { level: "bachelor", label: "Computing and Science", amount: 18000, currency: "EUR", note: "2026-27.", source: maynoothFees },
    ],
    rules: [{
      level: "bachelor", needs: "class12", text: "Completed Class 12. The percentage for Indian applicants isn't confirmed here.", ielts: 6.5,
      englishText: "IELTS 6.5 overall. Science programmes ask for 6.0.", alsoAsked: ["Subject requirements of the programme"], source: maynoothFees,
    }],
    windows: [],
  },
  limerick: {
    kind: "University", city: "Limerick", website: "https://www.ul.ie", levels: ["bachelor", "master"], fields: ["business", "engineering", "other"],
    about: "A public university on the River Shannon with a large campus.",
    fees: [
      { level: "bachelor", label: "Arts and Business", amount: 17500, currency: "EUR", note: "2026-27.", source: limerickFees },
      { level: "bachelor", label: "Science and Engineering", amount: 22700, currency: "EUR", note: "2026-27.", source: limerickFees },
      { level: "master", amount: 18000, max: 18600, currency: "EUR", note: "Taught Master's, 2026-27.", source: limerickFees },
    ],
    rules: [{
      level: "bachelor", needs: "class12", text: "Class 12 (CBSE, CISCE or Metro State Boards) with first class and an average of at least 70%.", minPercent: 70, ielts: 6.5,
      englishText: "IELTS 6.5 overall, with at least 6.0 in each part.", source: src("University of Limerick: applicants from India", "https://ul.ie/courses/india"),
    }],
    windows: [],
  },
};

const slugOf = (country: string) => destinations.find((d) => d.country === country)!.slug;

const own: Institution[] = universities.map((u) => ({ ...details[u.slug], slug: u.slug, name: u.name, country: u.country, destination: slugOf(u.country), relation: u.recommended ? "recommended" : "listed", note: u.note, logo: u.logo }));

type General = [slug: string, name: string, country: string, city: string, website: string, fields: Institution["fields"]];
/** Well-known institutions shown for orientation where BEA has few or none of its own. Only name, city and website are given. */
const general: General[] = [
  ["sapienza", "Sapienza University of Rome", "Italy", "Rome", "https://www.uniroma1.it/en", ["computing", "engineering", "business", "health", "other"]],
  ["politecnico-di-milano", "Politecnico di Milano", "Italy", "Milan", "https://www.polimi.it/en", ["computing", "engineering", "automation", "environment"]],
  ["padua", "University of Padua", "Italy", "Padua", "https://www.unipd.it/en", ["computing", "engineering", "business", "health", "other"]],
  ["bologna", "University of Bologna", "Italy", "Bologna", "https://www.unibo.it/en", ["computing", "engineering", "business", "health", "other"]],
  ["tu-munich", "Technical University of Munich", "Germany", "Munich", "https://www.tum.de/en", ["computing", "engineering", "automation", "environment", "business", "health"]],
  ["heidelberg", "Heidelberg University", "Germany", "Heidelberg", "https://www.uni-heidelberg.de/en", ["computing", "health", "other"]],
  ["tu-delft", "Delft University of Technology", "Netherlands", "Delft", "https://www.tudelft.nl/en", ["computing", "engineering", "automation", "environment"]],
  ["amsterdam", "University of Amsterdam", "Netherlands", "Amsterdam", "https://www.uva.nl/en", ["computing", "business", "health", "other"]],
  ["manchester", "University of Manchester", "UK", "Manchester", "https://www.manchester.ac.uk", ["computing", "engineering", "business", "health", "other"]],
  ["edinburgh", "University of Edinburgh", "UK", "Edinburgh", "https://www.ed.ac.uk", ["computing", "engineering", "business", "health", "other"]],
  ["arizona-state", "Arizona State University", "USA", "Tempe", "https://www.asu.edu", ["computing", "engineering", "business", "health", "environment", "other"]],
  ["purdue", "Purdue University", "USA", "West Lafayette", "https://www.purdue.edu", ["computing", "engineering", "business", "health", "other"]],
  ["seoul-national", "Seoul National University", "South Korea", "Seoul", "https://en.snu.ac.kr", ["computing", "engineering", "business", "health", "other"]],
  ["yonsei", "Yonsei University", "South Korea", "Seoul", "https://www.yonsei.ac.kr/en_sc/", ["computing", "engineering", "business", "health", "other"]],
  ["university-of-malta", "University of Malta", "Malta", "Msida", "https://www.um.edu.mt", ["computing", "engineering", "business", "health", "other"]],
  ["university-of-latvia", "University of Latvia", "Latvia", "Riga", "https://www.lu.lv/en/", ["computing", "business", "health", "other"]],
  ["riga-stradins", "Rīga Stradiņš University", "Latvia", "Riga", "https://www.rsu.lv/en", ["health", "business"]],
  ["university-of-cyprus", "University of Cyprus", "Cyprus", "Nicosia", "https://www.ucy.ac.cy/en/", ["computing", "engineering", "business", "health", "other"]],
  ["tbilisi-state-medical", "Tbilisi State Medical University", "Georgia", "Tbilisi", "https://tsmu.edu", ["health"]],
  ["university-of-mauritius", "University of Mauritius", "Mauritius", "Réduit", "https://www.uom.ac.mu", ["computing", "engineering", "business", "health", "other"]],
];

const order = destinations.map((d) => d.country as string);
export const institutions: Institution[] = [
  ...own,
  ...general.map(([slug, name, country, city, website, fields]): Institution => ({
    slug, name, country, city, website, fields, destination: slugOf(country), relation: "general", kind: "University", note: "",
    about: `A general listing so you can start your own research in ${country}. BEA hasn't confirmed its fees, courses or entry rules here.`,
    levels: ["bachelor", "master"], fees: [], rules: [], windows: [],
  })),
].sort((a, b) => order.indexOf(a.country) - order.indexOf(b.country));

export const findInstitution = (slug: string) => institutions.find((i) => i.slug === slug);
