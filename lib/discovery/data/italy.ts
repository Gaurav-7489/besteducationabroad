import type { Level, UniversityDetails } from "../types";

/** Application status for the September 2027 intake, from BEA's December 2026 update. */
const open = "Open";
const soon = "Opening soon";
const second = "Second call opening soon";

const italy = (city: string, website: string, courseList: string, about: string, src: string, alt: string, status: Partial<Record<"Bachelor's" | "Master's", string>>): UniversityDetails => ({
  city, website, courseList, about, partial: true, openFor: Object.values(status).includes(open) ? "2027" : undefined,
  photo: { src: `/images/campuses/${src}.webp`, alt, source: ["naples", "genoa", "marche", "tuscany"].includes(src) ? "BEA" : "Unsplash" },
  facts: [
    ...Object.entries(status).map(([level, value]) => ({ label: `${level} 2027`, value })),
    { label: "Scholarship", value: "Regional scholarships, if you qualify" },
  ],
});

export const italyDetails: Record<string, UniversityDetails> = {
  pisa: italy("Pisa", "https://www.unipi.it/en/", "https://www.unipi.it/en/international-students/programmes-taught-in-english/", "A historic public university, strong in engineering and computer science.", "pisa", "The Leaning Tower of Pisa", { "Master's": open }),
  bologna: italy("Bologna", "https://www.unibo.it/en", "https://www.unibo.it/en/study", "One of the oldest universities in the world, with campuses across Emilia-Romagna.", "cinque-terre", "Italy's Ligurian coast", { "Master's": open }),
  sapienza: italy("Rome", "https://www.uniroma1.it/en", "https://www.uniroma1.it/en/pagina/call-applications-english-taught-programmes", "Rome's largest public university, founded in 1303.", "rome", "The Colosseum, Rome", { "Master's": soon }),
  florence: italy("Florence", "https://www.unifi.it/en", "https://www.unifi.it/en/news/studying-english-florence", "A public university in the city of the Renaissance.", "florence", "Florence Cathedral", { "Master's": "From 10 December 2026" }),
  padua: italy("Padua", "https://www.unipd.it/en/", "https://www.unipd.it/en/corsi-laurea-lingua-inglese", "A historic public university near Venice with a wide choice in English.", "dolomites", "The Dolomites, northern Italy", { "Master's": second }),
  turin: italy("Turin", "https://en.unito.it", "https://en.unito.it/studying-unito/programs/degree-programs/degree-programs-english", "A large public university in north-west Italy.", "dolomites", "The Alps, northern Italy", { "Master's": open }),
  "milano-bicocca": italy("Milan", "https://en.unimib.it", "https://en.unimib.it/education/teaching/bachelors-and-masters-degrees/sciences-masters-degree-programmes", "A modern public university in Milan, strong in science and economics.", "milan", "Milan Cathedral", { "Master's": open }),
  "naples-federico-ii": italy("Naples", "https://www.unina.it/en/", "https://www.international.unina.it/international-courses-catalogue/", "Southern Italy's best-known public university.", "naples", "Naples and Mount Vesuvius", { "Master's": "From 9 December 2026" }),
  venice: italy("Venice", "https://www.unive.it/pag/13526/", "https://www.unive.it/pag/15612/", "A public university for economics, languages, culture and science.", "venice", "The Grand Canal, Venice", { "Master's": soon }),
  "rome-tor-vergata": italy("Rome", "https://web.uniroma2.it/en", "https://web.uniroma2.it/en/percorso/courses/sezione/courses_held_in_english", "A campus university in Rome with many degrees in English.", "rome-tiber", "The Tiber, Rome", { "Master's": open }),
  genoa: italy("Genoa", "https://unige.it/en", "https://corsi.unige.it/en/corsi/lingua/en", "A public university in a port city, known for engineering and naval design.", "genoa", "Genoa", { "Master's": soon }),
  pavia: italy("Pavia", "https://en.unipv.it", "https://apply.unipv.eu/en_GB/news/new/55-discover-our-english-taught-programs", "A public university in a student city near Milan.", "milan", "Milan, near Pavia", { "Master's": second }),
  siena: italy("Siena", "https://en.unisi.it", "https://en.unisi.it/teaching/degree-courses-taught-english", "A public university in Tuscany, strong in economics and biotechnology.", "tuscany", "The Tuscan countryside", { "Master's": open }),
  marche: italy("Ancona", "https://www.international.univpm.it", "https://www.international.univpm.it/wp-content/uploads/2025/12/UNIVPM-ADMISSION-GUIDELINES_movein_2026-2027-1.pdf", "Università Politecnica delle Marche, on the Adriatic coast.", "marche", "A hill town in the Marche region", { "Bachelor's": open, "Master's": open }),
  laquila: italy("L'Aquila", "https://www.univaq.it/en/", "https://www.univaq.it/en/section.php?id=1958&lang_s=en", "A public university in the Apennines, focused on engineering and applied science.", "dolomites", "Mountains in Italy", { "Master's": open }),
  messina: italy("Messina", "https://international.unime.it", "https://international.unime.it/study-us/english-taught-programmes", "A public university on the Sicilian coast.", "cinque-terre", "The Italian coast", { "Bachelor's": open, "Master's": open }),
  macerata: italy("Macerata", "https://www.unimc.it/en", "https://www.unimc.it/en/courses/masters-degree", "A public university for law, humanities and social sciences.", "marche", "A hill town in the Marche region", { "Bachelor's": open, "Master's": open }),
  camerino: italy("Camerino", "https://international.unicam.it", "https://international.unicam.it/courses/master", "A small public university with science degrees in English.", "tuscany", "Countryside in central Italy", { "Master's": open }),
};

/** Degrees the universities' own pages name as taught in English (31 December 2026). Not every degree is here. */
export const italyCourses: Record<string, Partial<Record<Level, string>>> = {
  pisa: { master: `
Artificial Intelligence and Data Engineering
Communications Engineering
Computer Engineering
Computer Science
Cybersecurity
Data Science and Business Informatics
Digital Intelligence and Change Management
Economics
Exploration and Applied Geophysics
Informatics for Digital Health
Nuclear Engineering
` },
  bologna: { master: `
Applied Economics and Markets
Artificial Intelligence
Business Administration and Sustainability | Forlì
Digital Transformation Management | Cesena
Economics and Econometrics
Economics and Public Policy
Global Cultures
Health Economics and Management
International Horticultural Science | With Bolzano
International Management
International Politics and Economics | Forlì
International Relations and Diplomatic Affairs
Resource Economics and Sustainable Development | Rimini
Service Management | Rimini
` },
  sapienza: { bachelor: `
Applied Computer Science and Artificial Intelligence
Bioinformatics
Business Administration and Management
Classics
Economics and Finance
Global Humanities
Molecular Biology, Medicinal Chemistry and Computer Science for Pharmaceutical Applications | Latina
Sustainable Building Engineering | Rieti
`, master: `
Artificial Intelligence and Robotics
Cybersecurity
Data Science
English and Anglo-American Studies
Physics
Space and Astronautical Engineering
` },
  florence: { bachelor: `
Sustainable Business for Societal Challenges
`, master: `
Advanced Molecular Sciences
Design of Sustainable Tourism Systems
Economics and Development
Finance and Risk Management
Geoengineering
Geography, Spatial Management, Heritage for International Cooperation
Management Engineering
Mechanical Engineering for Sustainability
Tropical and Subtropical Agriculture
` },
  padua: { bachelor: `
Animal Care
Biology of Human and Environmental Health
Earth and Climate Dynamics
Economics
Governance and Decision-Making
Information Engineering
Italian Medieval and Renaissance Studies
Psychological Science
Techniques and Methods in Psychological Science
`, master: `
Aerospace Engineering
Applied Economics
Astrophysics and Cosmology
Cognitive Science for Human-Centric Technologies | Mainly online
Computational Finance
Computer Engineering
Computer Science
Cybersecurity
Data Science
English Studies
Medicine and Surgery | 6 years
Medicine and Surgery, MedTech | 6 years
` },
  turin: { bachelor: `
Business and Management
Global Law and Transnational Legal Studies
`, master: `
Area and Global Studies for International Cooperation
Artificial Intelligence and High Performance Computing Technologies
Economics
Economics and Finance with Data Science
English and American Studies
Medicine and Surgery | 6 years, Orbassano
Quantitative Finance and Insurance
Stochastics and Data Science
` },
  "milano-bicocca": { master: `
Artificial Intelligence for Science and Technology
Astrophysics and Space Physics
Data Science
Economics and Technologies for Sustainability
International Economics
Marine Sciences
Materials Science and Nanotechnology
Optometry and Vision Science
` },
  "naples-federico-ii": { bachelor: `
Electrical Engineering and Information Technology
`, master: `
Architecture and Heritage
Biology of Extreme Environments
Data Science
Economics and Finance
Marine Biology and Aquaculture
Mathematical Engineering
Quantum Science and Engineering
Transportation Engineering and Mobility
Volcanology
` },
  venice: { bachelor: `
Ancient Civilizations for the Contemporary World
Business Administration and Management
Computer Science, Data Science
Digital Management
Economics and Business
Hospitality Innovation and e-Tourism
International and Economic Studies
Italian and Mediterranean Studies
Philosophy
`, master: `
Computer Science and Information Technology
Conservation Science and Technology for Cultural Heritage
Data Analytics for Business and Society
Digital and Public Humanities
Economics, Finance and Sustainability
Engineering Physics
Environmental Engineering for the Green Transition
Environmental Humanities
Environmental Sciences
European, American and Postcolonial Language and Literature
Global Accounting and Finance
Global Development and Entrepreneurship
Innovation and Management for Culture and Creativity
International Management
Language Sciences
Science and Technology of Bio and Nanomaterials
Sustainable Chemistry and Technologies
Tourism Management and Sustainability
` },
  "rome-tor-vergata": { bachelor: `
Business Administration and Economics
Engineering Sciences
Global Governance
Tourism Sciences | Innovation Tourism for Made in Italy
`, master: `
Art History in Rome, from Late Antiquity to the Present
Astrophysics and Space Science
Business Administration
Chemistry for Nano-Engineering
Clinical Psychosexology
Economics
European Economy and Business Law
European History
Finance and Banking
ICT and Internet Engineering
Management Engineering | Technologies and New Frontiers Management
Mechatronics Engineering
Medicine and Surgery | 6 years
Pharmacy | 5 years
Physical Activity and Health Promotion
Physics of Complex Systems and Big Data
Physics of Fundamental Interactions and Experimental Techniques
Tourism Strategy, Cultural Heritage and Made in Italy
` },
  genoa: { bachelor: `
Maritime Science and Technology
`, master: `
Bioengineering
Computer Engineering
Computer Science
Digital Humanities
Economics and Data Science
Electrical Engineering for Energy Transition
Energy Engineering | Savona
Engineering for Natural Risk Management | Savona
Engineering Technology for Strategy and Security
Environmental Engineering
Internet and Multimedia Engineering
Management for Energy and Environmental Transition
Medical-Pharmaceutical Biotechnology
Naval Architecture and Marine Engineering
Robotics Engineering
Safe Transport and Logistics Engineering
Sustainable Polymer and Process Chemistry
Yacht Design | La Spezia
` },
  pavia: { bachelor: `
Social Sciences for Global Challenges
`, master: `
Ancient Mediterranean World: History, Archaeology and Art
Computer Engineering
Electrical Engineering
Medicine and Surgery | 6 years
World Politics and International Relations
` },
  siena: { bachelor: `
Biotech Engineering for Health
Economics and Management
`, master: `
Applied Mathematics
Artificial Intelligence and Automation Engineering
Dentistry and Dental Prosthodontics | 6 years
Economics
Electronics and Communications Engineering
Engineering Management
European Studies
Finance
International Accounting and Management
Language and Mind: Linguistics and Cognitive Studies
Medical Biotechnologies
` },
  marche: { bachelor: `
Digital Economics and Business
Environmental Sciences and Civil Protection
`, master: `
Biomedical Engineering
Data Science for Finance and Economics
Environmental Engineering
Environmental Hazard and Disaster Risk Management
Food and Beverage Innovation and Management
Green Industrial Engineering | Pesaro
International Economics and Commerce
Marine Biology
Medicine and Surgery, MedTech | 6 years
` },
  laquila: { master: `
Applied Data Science
Atmospheric Science and Technology for Meteorology and Climate
Computer Science
Computing Systems Engineering
Control Systems and Automation Engineering
Infrastructure Engineering
Mathematics
Neurosciences
Physics
Structural and Construction Engineering
Telecommunications Engineering
` },
  messina: { bachelor: `
Business Management
Civil Engineering
Data Analysis
Marine Biology and Blue Biotechnologies
Transnational and European Legal Studies
`, master: `
Business Consulting and Management
Civil Engineering | Water-related risks
Cognitive Science and Theory of Communication
Data Science
Engineering in Computer Science
Geophysical Sciences for Seismic Risk
Physics
Quantitative Methods for Finance
` },
  macerata: { bachelor: `
International, European and Comparative Legal Studies
`, master: `
Global Politics and International Relations
International Tourism and Destination Management
` },
  camerino: { bachelor: `
Biosciences and Biotechnology
`, master: `
Biological Sciences
Chemistry
Computer Science
Geoenvironmental Resources and Risks
Mathematics and Applications
Physics
` },
};
