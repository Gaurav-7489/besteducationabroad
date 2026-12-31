import type { UniversityDetails } from "../types";
import { guideDetails } from "./guide";
import { italyDetails } from "./italy";

/** The day the facts and course lists below were last read on the official pages. */
export const CHECKED = "30 December 2026";

const tuition = "Tuition a year";
const english = "English";
const apply = "Apply";
const save = "Scholarship";
const january = "7 to 21 January 2027";

/** Details for each university in `lib/site.ts`, which sets the names and the order. Courses are in `courses.ts`. */
export const details: Record<string, UniversityDetails> = {
  "up-level": {
    about: "One-year professional Master's programmes in Italy.",
    photo: { src: "/images/destinations/italy.webp", alt: "Florence, Italy" },
    facts: [],
  },
  "tokyo-international-university": {
    city: "Tokyo", website: "https://www.tiu.ac.jp/etrack/", courseList: "https://www.tiu.ac.jp/etrack/",
    about: "Full degrees taught in English. You don't need Japanese to start.",
    photo: { src: "/images/campuses/tokyo-international-university.webp", alt: "TIU Ikebukuro campus, Tokyo", credit: { by: "Asanagi", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Tokyo_International_University_Ikebukuro_campus_2023-10-12.jpg" } },
    facts: [
      { label: tuition, value: "¥1,100,000 to ¥1,400,000 (Bachelor's)", url: "https://www.tiu.ac.jp/etrack/admissions/tuition/" },
      { label: english, value: "IELTS 6.0", url: "https://www.tiu.ac.jp/etrack/wp-content/uploads/application_guideline_for_first_year.pdf" },
      { label: save, value: "30% to 100% of tuition", url: "https://www.tiu.ac.jp/etrack/admissions/tuition/" },
    ],
  },
  "haaga-helia": {
    city: "Helsinki and Porvoo", website: "https://www.haaga-helia.fi/en", courseList: "https://www.haaga-helia.fi/en/education",
    about: "A business university of applied sciences, strong in tourism, hospitality and digital business.",
    photo: { src: "/images/campuses/haaga-helia.webp", alt: "Pasila, Helsinki, where Haaga-Helia has its main campus", credit: { by: "Paasikivi", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Ilmakuva_Pasilan_Triplasta.jpg" } },
    facts: [
      { label: tuition, value: "€11,000 (Bachelor's)", url: "https://www.haaga-helia.fi/en/bachelor/degree-programme-international-business" },
      { label: apply, value: `30 October 2026 to 12 May 2027, or ${january}`, url: "https://www.haaga-helia.fi/en/apply/rolling-admission-bachelors-studies" },
    ],
  },
  seamk: {
    city: "Seinäjoki", website: "https://www.seamk.fi/en/", courseList: "https://www.seamk.fi/en/all-studies/",
    about: "A practical university of applied sciences in western Finland.",
    photo: { src: "/images/campuses/seamk.webp", alt: "Frami campus buildings, Seinäjoki", credit: { by: "Kotivalo", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Frami-buildings-in-Sein%C3%A4joki-Finland.jpg" } },
    facts: [
      { label: tuition, value: "€9,500 (Bachelor's), €11,500 (Master's)", url: "https://www.seamk.fi/en/admissions/tuition-fees/" },
      { label: apply, value: january, url: "https://www.seamk.fi/en/admissions/how-to-apply-to-seamk/" },
      { label: save, value: "10% off the first year if you pay early", url: "https://www.seamk.fi/en/admissions/tuition-fees/" },
    ],
  },
  "lapland-amk": {
    city: "Rovaniemi, Kemi and Tornio", website: "https://lapinamk.fi/en/", courseList: "https://lapinamk.fi/en/studies/applying-for-degree-programmes/",
    about: "Lapland University of Applied Sciences, on the Arctic Circle.",
    photo: { src: "/images/campuses/lapland-amk.webp", alt: "Lapland UAS campus, Rovaniemi", credit: { by: "Xepheid", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Lapland_university_of_applied_sciences_2020.jpg" } },
    facts: [
      { label: tuition, value: "€9,500 (Bachelor's)", url: "https://lapinamk.fi/en/for-students/during-your-studies/study-guidelines-and-rules/tuition-fee-at-lapland-uas/" },
      { label: apply, value: january, url: "https://www.studyinfinland.fi/news-events/January-2027-joint-application" },
      { label: save, value: "20% off the first year if you pay early", url: "https://lapinamk.fi/en/for-students/during-your-studies/study-guidelines-and-rules/tuition-fee-at-lapland-uas/" },
    ],
  },
  humak: {
    city: "Helsinki", website: "https://www.humak.fi/en/", courseList: "https://www.humak.fi/en/degree-programmes/bachelors-degrees/",
    about: "A university of applied sciences for outdoor education, community work and wellbeing.",
    photo: { src: "/images/destinations/finland.webp", alt: "Helsinki, where Humak teaches its English degrees" },
    facts: [
      { label: tuition, value: "€12,500 (Bachelor's), €14,000 (Wellbeing Tourism Master's)", url: "https://www.humak.fi/en/education/bachelor-of-humanities-community-educator-adventure-and-outdoor-education/" },
      { label: apply, value: january, url: "https://www.studyinfinland.fi/news-events/January-2027-joint-application" },
      { label: save, value: "30% off the next year for 60 credits", url: "https://www.humak.fi/en/education/bachelor-of-humanities-community-educator-adventure-and-outdoor-education/" },
    ],
  },
  xamk: {
    city: "Kotka, Kouvola, Mikkeli and Savonlinna", website: "https://www.xamk.fi/en/", courseList: "https://www.xamk.fi/en/education-and-degrees/find-bachelors-degree-programmes/",
    about: "South-Eastern Finland University of Applied Sciences, with four campuses.",
    photo: { src: "/images/campuses/xamk.webp", alt: "Xamk campus, Mikkeli", credit: { by: "Kativesalainen1", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Mikkelin-kampus.jpg" } },
    facts: [
      { label: tuition, value: "€10,700 (Bachelor's), €13,500 (Master's)", url: "https://www.xamk.fi/tuition-fees" },
      { label: english, value: "IELTS 6.0", url: "https://www.xamk.fi/en/education-and-degrees/applying/rolling-admission/" },
      { label: apply, value: january, url: "https://www.studyinfinland.fi/news-events/January-2027-joint-application" },
    ],
  },
  "university-of-oulu": {
    city: "Oulu", website: "https://www.oulu.fi/en", courseList: "https://www.oulu.fi/en/apply",
    about: "A large research university in northern Finland.",
    photo: { src: "/images/campuses/university-of-oulu.webp", alt: "Linnanmaa campus, University of Oulu", credit: { by: "Estormiz", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Linnanmaa_University_of_Oulu_20250716_01.jpg" } },
    facts: [
      { label: tuition, value: "€10,000 (Bachelor's), €8,500 to €14,000 (Master's)", url: "https://www.oulu.fi/en/apply/how-apply/university-oulu-tuition-fees-and-scholarships-for-international-applicants" },
      { label: english, value: "IELTS 6.5 (Master's)", url: "https://www.oulu.fi/en/apply/how-apply/applying-masters-programmes/language-requirements-for-masters-degrees" },
      { label: save, value: "Up to 30% off the first year if you pay early", url: "https://www.oulu.fi/en/apply/how-apply/university-oulu-tuition-fees-and-scholarships-for-international-applicants" },
    ],
  },
  "abo-akademi": {
    city: "Turku and Vaasa", website: "https://www.abo.fi/en/", courseList: "https://www.abo.fi/en/study/apply/international-master-programmes/",
    about: "Finland's Swedish-language university, with Master's degrees taught in English.",
    photo: { src: "/images/campuses/abo-akademi.webp", alt: "Turku, home of Åbo Akademi", credit: { by: "Ninara", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Turku_Cathedral_Park_2020.jpg" } },
    facts: [
      { label: tuition, value: "€12,000 (Master's)", url: "https://www.abo.fi/en/study/apply/international-master-programmes/scholarship-programme-for-master-students/" },
      { label: apply, value: january, url: "https://www.abo.fi/en/study/apply/international-master-programmes/application-process/" },
      { label: save, value: "€4,000 off each year, with conditions", url: "https://www.abo.fi/en/study/apply/international-master-programmes/scholarship-programme-for-master-students/" },
    ],
  },
  karelia: {
    city: "Joensuu", website: "https://www.karelia.fi/en/", courseList: "https://www.karelia.fi/en/bachelors-degrees/",
    about: "A university of applied sciences in Joensuu, eastern Finland.",
    photo: { src: "/images/campuses/karelia.webp", alt: "Karelia UAS campus, Joensuu", credit: { by: "Sjiili", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Karelia-ammattikorkeakoulu_W%C3%A4rtsil%C3%A4-kampus_P%C3%A4%C3%A4sis%C3%A4%C3%A4nk%C3%A4ynti.jpg" } },
    facts: [{ label: tuition, value: "€9,000 (January 2027 intake)", url: "https://www.karelia.fi/en/application-period-bachelors-degrees-january-2027-intake/" }],
  },
  diaconia: {
    city: "Helsinki", website: "https://www.diak.fi/en/", courseList: "https://www.diak.fi/en/apply-to-diak/",
    about: "Diak, a university of applied sciences for health care and social services.",
    photo: { src: "/images/campuses/diaconia.webp", alt: "Diak campus, Helsinki", credit: { by: "Coen", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Diaconia_University_of_Applied_Sciences_in_Kyl%C3%A4saari%2C_Helsinki%2C_Finland%2C_2021.jpg" } },
    facts: [
      { label: tuition, value: "€10,500 (Bachelor's)", url: "https://www.diak.fi/en/education-and-learning/how-to-apply/faq-admissions/" },
      { label: apply, value: `Rolling from 30 October 2026, or ${january}`, url: "https://www.diak.fi/en/education-and-learning/how-to-apply/rolling-admission/" },
    ],
  },
  "helsinki-university": {
    city: "Helsinki", website: "https://www.helsinki.fi/en", courseList: "https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes",
    about: "Finland's oldest and largest university.",
    photo: { src: "/images/campuses/helsinki-university.webp", alt: "Main building, University of Helsinki", credit: { by: "Marty B", licence: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:University_of_Helsinki%2C_Main_Building_%2852890870759%29.jpg" } },
    facts: [
      { label: tuition, value: "€13,000 to €18,000 (Master's)", url: "https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme" },
      { label: save, value: "50% tuition waivers", url: "https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme" },
    ],
  },
  centria: {
    city: "Kokkola and Pietarsaari", website: "https://net.centria.fi/en/", courseList: "https://net.centria.fi/en/education/",
    about: "A small, international university of applied sciences on Finland's west coast.",
    photo: { src: "/images/campuses/centria.webp", alt: "Kokkola, home of Centria", credit: { by: "Santeri Viinamäki", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Kokkola_raatihuone_20190527.jpg" } },
    facts: [
      { label: tuition, value: "€9,500 (Bachelor's)", url: "https://net.centria.fi/en/education/how-to-apply/funding-your-studies/bachelors-degree-programmes/" },
      { label: apply, value: `30 October 2026 to 31 May 2027, or ${january}`, url: "https://net.centria.fi/en/education/how-to-apply/how-to-apply-for-bachelors/" },
    ],
  },
  yorkville: {
    city: "Toronto and Vancouver", website: "https://www.yorkvilleu.ca", courseList: "https://www.yorkvilleu.ca/programs/",
    about: "A private university with campus and online degrees.",
    photo: { src: "/images/destinations/canada.webp", alt: "Toronto, one of Yorkville University's campus cities" },
    facts: [{ label: "Tuition", value: "CAD 59,150 for the whole BBA (Accounting)", url: "https://www.yorkvilleu.ca/programs/bachelor-of-business-administration/accounting/" }],
  },
  algoma: {
    city: "Sault Ste. Marie and Brampton", website: "https://algomau.ca", courseList: "https://algomau.ca/programs/",
    about: "A public Ontario university with small classes.",
    photo: { src: "/images/campuses/algoma.webp", alt: "Algoma University, Sault Ste. Marie", credit: { by: "Fungus Guy", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Algoma_University_2.JPG" } },
    facts: [
      { label: tuition, value: "CAD 22,601", url: "https://algomau.ca/students/student-accounts/tuition-residence-fees/" },
      { label: english, value: "IELTS 6.0, or 6.5 for some programmes", url: "https://algomau.ca/admissions/admissions-requirements/english-language-requirements/" },
      { label: save, value: "CAD 5,000 a year Chancellor's Award", url: "https://algomau.ca/students/tuition-scholarships-financial-aid/awards-scholarships/international-scholarships/" },
    ],
  },
  conestoga: {
    city: "Kitchener", website: "https://www.conestogac.on.ca", courseList: "https://www.conestogac.on.ca/international",
    about: "A large Ontario college with degrees, diplomas and certificates.",
    photo: { src: "/images/campuses/conestoga.webp", alt: "Kitchener, home of Conestoga College", credit: { by: "Tomasz Adamski", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Kitchener_Skyline_December_2021.jpg" } },
    facts: [
      { label: tuition, value: "CAD 15,477 (Animation)", url: "https://www.conestogac.on.ca/fulltime/animation/description" },
      { label: english, value: "IELTS 6.0 (diplomas), 6.5 (degrees)", url: "https://www.conestogac.on.ca/international/apply-to-conestoga/admission-requirements" },
    ],
  },
  "st-clair": {
    city: "Windsor", website: "https://www.stclaircollege.ca", courseList: "https://www.stclaircollege.ca/programs",
    about: "An Ontario college in Windsor, across the river from Detroit.",
    photo: { src: "/images/campuses/st-clair.webp", alt: "St. Clair College building, Windsor", credit: { by: "Chris Woodrich", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:TD_Student_Success_Centre_of_St_Clair_College%2C_Windsor%2C_Ontario%2C_2025-06-22.jpg" } },
    facts: [],
  },
  trent: {
    city: "Oshawa", website: "https://www.trentu.ca/durham", courseList: "https://www.trentu.ca/futurestudents/programs",
    about: "Trent University's campus in the Greater Toronto Area.",
    photo: { src: "/images/campuses/trent.webp", alt: "Oshawa, home of the Trent Durham campus", credit: { by: "Frunze103", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Oshawa_City_Hall%2C_Summer_2017.jpg" } },
    facts: [
      { label: tuition, value: "CAD 37,410", url: "https://www.trentu.ca/international/node/88" },
      { label: english, value: "IELTS 6.5", url: "https://trentu.ca/futurestudents/admissions/international-students/english-proficiency" },
    ],
  },
  maynooth: {
    city: "Maynooth", website: "https://www.maynoothuniversity.ie", courseList: "https://www.courses.maynoothuniversity.ie/",
    about: "A public university in a university town near Dublin.",
    photo: { src: "/images/campuses/maynooth.webp", alt: "Maynooth University campus", credit: { by: "瑞丽江的河水", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Maynooth_University%2C_2024-01-11.jpg" } },
    facts: [
      { label: tuition, value: "€16,500 to €18,000 (Bachelor's)", url: "https://www.maynoothuniversity.ie/international" },
      { label: english, value: "IELTS 6.5", url: "https://www.maynoothuniversity.ie/international" },
    ],
  },
  limerick: {
    city: "Limerick", website: "https://www.ul.ie", courseList: "https://www.ul.ie/study",
    about: "A public university with a large campus on the River Shannon.",
    photo: { src: "/images/campuses/limerick.webp", alt: "University of Limerick campus", credit: { by: "William Murphy", licence: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:A_VISIT_TO_THE_UNIVERSITY_OF_LIMERICK_CAMPUS_--_REF-105335_%2818122314894%29.jpg" } },
    facts: [
      { label: tuition, value: "€17,500 to €22,700 (Bachelor's), €18,000 to €18,600 (Master's)", url: "https://www.ul.ie/fees" },
      { label: english, value: "IELTS 6.5", url: "https://ul.ie/courses/india" },
      { label: "Class 12", value: "70% average", url: "https://ul.ie/courses/india" },
    ],
  },
  samk: {
    city: "Pori and Rauma", website: "https://www.samk.fi/en/", courseList: "https://www.samk.fi/en/apply-to-study/tuition-fees-and-scholarships/",
    about: "Satakunta University of Applied Sciences, on Finland's west coast.",
    photo: { src: "/images/destinations/finland.webp", alt: "Helsinki, Finland" },
    facts: [
      { label: tuition, value: "€9,500 to €10,500 (Bachelor's), €9,500 (Master's)", url: "https://www.samk.fi/en/apply-to-study/tuition-fees-and-scholarships/" },
      { label: apply, value: "By 21 January 2027 (Physiotherapy)", url: "https://www.samk.fi/en/degree/physiotherapy-bachelor-of-health-care/" },
    ],
  },
  "university-of-turku": {
    city: "Turku", website: "https://www.utu.fi/en", courseList: "https://www.utu.fi/en/study-at-utu/FAQ", partial: true,
    about: "A research university in Finland's oldest city.",
    photo: { src: "/images/campuses/abo-akademi.webp", alt: "Turku, Finland", credit: { by: "Ninara", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Turku_Cathedral_Park_2020.jpg" } },
    facts: [
      { label: tuition, value: "€10,000 or €12,000", url: "https://www.utu.fi/en/study-at-utu/scholarships-and-tuition-fees" },
      { label: apply, value: "January 2027", url: "https://www.utu.fi/en/study-at-utu/masters-degree-programme-in-education-and-learning" },
      { label: save, value: "€2,000 early bird discount (Master's)", url: "https://www.utu.fi/en/study-at-utu/scholarships-and-tuition-fees" },
    ],
  },
  vamk: {
    city: "Vaasa", website: "https://www.vamk.fi/en/", courseList: "https://www.vamk.fi/en/applicant/programmes", partial: true,
    about: "A university of applied sciences in Vaasa, a centre for energy technology.",
    photo: { src: "/images/finland-campus.webp", alt: "A waterside campus in Finland" },
    facts: [
      { label: tuition, value: "€10,500 (Bachelor's), €12,000 (Master's)", url: "https://www.vamk.fi/en/applicant/apply/tuitionfees" },
      { label: apply, value: "1 October 2026 to 30 April 2027", url: "https://www.vamk.fi/en/ajankohtaista/applications-open-for-english-taught-degree-programmes-starting-in-autumn-2027" },
    ],
  },
  "tampere-university": {
    city: "Tampere", website: "https://www.tuni.fi/en", courseList: "https://www.tuni.fi/en/tau/masters-programmes", partial: true,
    about: "One of Finland's largest universities, joining technology, health and society.",
    photo: { src: "/images/blog/magic-finland-2.webp", alt: "Students walking to class" },
    facts: [
      { label: tuition, value: "€10,000 (Bachelor's), €12,000 (Master's)", url: "https://www.tuni.fi/en/tau/financial-matters/tuition-fees-and-scholarships" },
      { label: apply, value: `${january} (Bachelor's)`, url: "https://www.tuni.fi/en/tau/bachelors-programmes/computing-sciences-and-electrical-engineering" },
    ],
  },
  hamk: {
    city: "Hämeenlinna and Valkeakoski", website: "https://www.hamk.fi/en/", courseList: "https://www.hamk.fi/en/come-to-study/", partial: true,
    about: "Häme University of Applied Sciences, with seven campuses in southern Finland.",
    photo: { src: "/images/blog/magic-finland.webp", alt: "Students with campus bikes" },
    facts: [
      { label: tuition, value: "€9,700 (Bachelor's), €11,700 (Master's)", url: "https://www.hamk.fi/en/come-to-study/tuition-fees-and-scholarships/" },
      { label: apply, value: `${january}, or directly to HAMK`, url: "https://www.hamk.fi/en/how-do-i-apply-or-register-for-the-studies/" },
      { label: save, value: "Early bird: €8,900 (Bachelor's), €10,700 (Master's)", url: "https://www.hamk.fi/en/come-to-study/tuition-fees-and-scholarships/" },
    ],
  },
  ...italyDetails,
  ...guideDetails,
};
