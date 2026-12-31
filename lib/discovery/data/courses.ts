import type { Level } from "../types";
import { guideCourses } from "./guide";
import { italyCourses } from "./italy";

/**
 * Every course on each university's own list, one per line: `Title` or `Title | detail`.
 * Copied from the page in `universities.ts` (`courseList`). Add or remove a line to change the site.
 */
export const courseLists: Record<string, Partial<Record<Level, string>>> = {
  "tokyo-international-university": {
    bachelor: `
Business Economics
Data Science and AI
Digital Business and Innovation
International Relations
`,
    master: `
Digital Business and Innovation (M.S.)
Economics (M.A.)
International Relations (M.A.)
`,
    doctorate: `
Digital Business and Innovation (Ph.D.)
Economics (Ph.D.)
`,
  },
  "haaga-helia": {
    bachelor: `
Aviation Business | Porvoo
Business Information Technology
Digital Business Innovations
Hospitality and Tourism Experience Management | Helsinki
Hospitality Operations Management | Helsinki, taught in English and Finnish
International Business | Helsinki
Sports Coaching and Management
Strategic Hospitality Management | Online
Sustainable Tourism and Event Management | Porvoo
`,
    master: `
AI for Business Transformation | European Joint Master's
Business Technologies | Part-time
Business Technologies and Management | Double degree with Innsbruck
Leading Business Transformation | Part-time
Service Business Management | Part-time
Sports Coaching | Part-time
Strategising in Organisations | Online
Sustainable Aviation Business | Online
`,
  },
  "seamk": {
    bachelor: `
Automation Engineering | 4 years
Hospitality Management | 3.5 years
International Business | 3.5 years
Nursing | 3.5 years, in English and Finnish
Sustainable Food Processing | 4 years
TopUp Nursing | 1.5 years, for qualified nurses
`,
    master: `
International Business Management | 2 years, online
Social Services and Health Care, Development and Management | 1.5 to 2 years
`,
  },
  "lapland-amk": {
    bachelor: `
International Business
International Sport Business Management
Hospitality Management, Tourism
Machine Learning and Data Engineering
Northern Outdoor Sports and Guidance
Nursing | Kemi
`,
    master: `
Strategic Leadership and Business Transformation for Sustainable Futures | 1.5 to 2 years
`,
  },
  "humak": {
    bachelor: `
Adventure and Outdoor Education | Helsinki, 3.5 years
Youth Work and Community Wellbeing | Helsinki
`,
    master: `
Event Management | Helsinki
Sign Language Interpreting (EUMASLI) | Finland, Scotland and Germany
Wellbeing Tourism | Helsinki
`,
  },
  "xamk": {
    bachelor: `
Bioproduct Technology
Business Analytics
Digital International Business
Efficient Supply Chain Management
Game Art
Game Design
Game Technologies
Information Technology
Nursing
Physiotherapy
Tourism and Hospitality Business
Water Technology and Sustainability
`,
    master: `
Advanced Practice Nursing in Acute Care
Digital Industry and AI
Disaster Management
Electrical Engineering, Product Development
Innovation-Driven Business Growth
International Business Management
Sports Medicine and Exercise Physiology
Strategic Supply Chain Management
Virtual Production
`,
  },
  "university-of-oulu": {
    bachelor: `
Computer Science and Engineering
Electronics and Communications Engineering
International Business Management
Software Engineering and Information Systems
`,
    master: `
Architecture
Biochemistry
Biomedical Engineering
Business Analytics
Chemistry of Sustainable Processes and Materials
Computer Science and Engineering
Education for Global Futures and Leadership
Electronics
Environmental Engineering
Epidemiology and Biomedical Data Science
Finance
Financial and Management Accounting
Interdisciplinary Product Innovation and Creation
International Business Management
Learning, Education and Technology
Mineral Resources and Sustainable Mining, Geosciences
Mining Engineering, Mineral Processing and Geophysics
Responsible Economics and Finance
Software Engineering and Information Systems
Sustainable and Autonomous Systems
Sustainable Marketing
Wireless Communications Engineering
`,
  },
  "abo-akademi": {
    master: `
Advanced Practice Nursing
Biomedical Imaging
Developmental and Educational Psychology
Governance of Digitalization
Information Technology
International Law and Human Rights
Social Exclusion
Sustainable Chemical and Process Engineering
Teaching and Learning
`,
  },
  "karelia": {
    bachelor: `
Industrial Management
Information and Communication Technology
International Business
`,
    master: `
Sustainability Management | Engineering
`,
  },
  "diaconia": {
    bachelor: `
Nursing | Bachelor of Health Care
Social Services | Bachelor of Social Services
`,
  },
  "helsinki-university": {
    master: `
Agricultural Sciences
Agricultural, Environmental and Resource Economics
Area and Cultural Studies
Changing Education
Chemistry and Molecular Sciences
Cognitive Science
Computer Science
Contemporary Societies
Data Science
Ecology, Evolution and Biodiversity Conservation
Economics
English Studies
Environmental Change and Global Sustainability
European and Nordic Studies
Food Sciences
Forest Sciences
Genetics and Molecular Biosciences
Geography
Geology and Geophysics
Global Politics and Communication
Human Nutrition and Food-related Behaviour
International Food Business and Gastronomy
Law and Contemporary Governance
Life Science Informatics
Linguistic Diversity and Digital Humanities
Materials Research
Mathematics and Statistics
Meteorology, Atmospheric and Climate-System Sciences
Microbiology and Microbial Biotechnology
Neuroscience
One Health
Particle Physics and Astrophysical Sciences
Pharmaceutical Research, Development and Safety
Russian, Eurasian, and Eastern European Studies
Societal Security
Technologies for Sustainable Use of Renewable Resources
Theoretical and Computational Methods
Translational Medicine
Urban Studies and Planning
`,
  },
  "centria": {
    bachelor: `
Business Analytics | Kokkola
Business Management and Marketing | Kokkola
Chemical Engineering | Kokkola
Information Technology, Smart Devices and Solutions | Kokkola
Information Technology, Sustainable Software Engineering | Pietarsaari
International Business | Pietarsaari
Nursing | Kokkola
`,
    master: `
International Business Management | Kokkola or online
`,
  },
  "yorkville": {
    bachelor: `
Business Administration
Business Administration, Accounting
Business Administration, Energy Management
Business Administration, Project Management
Business Administration, Supply Chain Management
Creative Arts
Interior Design | Online
Nursing (BSN)
`,
    master: `
Business Administration (MBA)
Counselling Psychology | Online
Education, Adult Education | Online
Education, Curriculum and Pedagogy | Online
Education, Educational Leadership | Online
`,
    diploma: `
Graduate Certificate in Education, Leadership in Social Justice | Online
Graduate Certificate in Education, Teaching and Learning | Online
`,
    doctorate: `
Counselling and Psychotherapy | Online
`,
  },
  "algoma": {
    bachelor: `
Accounting
Anishinaabe Studies
Anishinaabemowin
Biology
Business Administration
Community Development
Community Economic and Social Development
Computer Science
Economics
English
Environmental Science
Finance and Economics
Geography, Geology and Land Stewardship
History
Law and Justice
Music
Political Science
Psychology
Social Work
Sociology
Visual Arts
`,
    master: `
Applied Artificial Intelligence
Biology
Business Analytics
Computer Science
Computer Science, Data Science and AI | 16 months
Global Business and Economy
Psychotherapy
Social Work
`,
  },
  "conestoga": {
    bachelor: `
Animation
Applied Biotechnology
Applied Technology, Architecture, Project and Facility Management
Business Administration - Accounting, Audit and Information Technology
Business Administration - Management
Community and Criminal Justice
Computer Science
Data Analytics
Data Science and Artificial Intelligence
Design
Digital Health Science
Early Learning Program Development
Engineering - Building Systems Engineering
Engineering - Electronic Systems Engineering
Engineering - Mechanical Systems Engineering
Engineering - Power Systems Engineering
Environmental Public Health
Interior Design
Policing
`,
    diploma: `
Advanced CNC Manufacturing
Advertising and Marketing Communications
Animation
Animation and Game Fundamentals
Applied Artificial Intelligence and Machine Learning | Optional co-op
Architecture - Construction Engineering Technology | Optional co-op
Baking and Pastry Arts
Baking and Pastry Arts Management | Optional co-op
Biotechnology Technician
Bookkeeping
Business
Business - Accounting
Business - Finance
Business - Human Resources
Business - Insurance | Optional co-op
Business - Marketing
Business - Supply Chain and Operations for Commercial Trucking
Business Administration - Accounting
Business Administration - Financial Planning
Business Administration - Management
Business Administration - Marketing
Business Fundamentals
Carpentry and Renovation Technician | Optional co-op
Civil Engineering Technician | Optional co-op
Civil Engineering Technology | Optional co-op
Community and Justice Services
Community Pharmacy Assistant
Computer Programming
Computer Programming and Analysis | Optional co-op
Computer Systems Technician - Information Technology Infrastructure and Services | Optional co-op
Construction Management | Optional co-op
Construction Techniques (Carpentry)
Construction Techniques (Carpentry, Electrical, HVAC and Welding)
Construction Techniques (Masonry, Plumbing, Electrical, and Carpentry)
Construction Techniques (Welding, HVAC, Plumbing, and Masonry)
Construction Techniques - Brick and Stone
Culinary Management | Co-op
Culinary Skills | Co-op
Cybersecurity Response Planning | Optional co-op
Design Foundations
Early Childhood Education
Educational Support
Electrical Engineering Technician
Electrical Engineering Technician - Industrial | Optional co-op
Electrical Engineering Technology | Optional co-op
Electrical Techniques
Electro Mechanical and Automation Maintenance | Optional co-op
Energy Systems Engineering Technology - Electrical | Optional co-op
Enhanced Practice for Internationally Educated Nurses
Environmental Control - Applied Engineering and Geoscience | Optional co-op
Esthetician
Financial Technology
Fitness and Health Promotion
Game - Art
Game - Design
General Arts and Science - English Language Studies
General Arts and Science - One Year
Graphic Design
Health Office Administration
Hearing Instrument Specialist
Heating, Refrigeration and Air Conditioning Technician
Human Resources Management | Optional co-op
Human Services Foundation
Infection Prevention and Control
Information Technology Project Management
Interior Decorating
Journalism
Management in Community Services
Massage Therapy
Mechanical Engineering Technician - Automated Manufacturing | Optional co-op
Mechanical Engineering Technology - Design and Analysis | Optional co-op
Mechanical Engineering Technology - Robotics and Automation | Optional co-op
Mechanical Technician - General Machinist | Optional co-op
Mechanical Technician - Tool and Die/Tool Maker | Optional co-op
Mechanical Techniques - Gas and Sheet Metal
Mechanical Techniques - Industrial Millwright
Mechanical Techniques - Plumbing
Media Foundations
Medical Laboratory Assistant/Technician
Medical Office Practices
Mental Health, Addiction and Substance Use
Motive Power Technician - Heavy Duty Equipment | Optional co-op
Motive Power Techniques - Heavy Duty Equipment Repair
Network Technical Support
Occupational Health, Safety and Wellness
Occupational Therapist Assistant and Physiotherapist Assistant
Office Administration - General
Payroll and Bookkeeping | Optional co-op
Personal Support Worker - International
Pet Grooming
Pharmacy Technician
Plumbing Technician
Practical Nursing
Pre-Health Sciences Pathway to Advanced Diplomas and Degrees
Pre-Health Sciences Pathway to Certificates and Diplomas
Professional Accounting Practice
Project Management - Information Technology with Embedded AI
Protection, Security and Investigation
Radio and Audio Production
Recreation and Sport Administration
Robotics and Industrial Automation | Optional co-op
Social Media Marketing
Social Service Worker
Software Engineering Technician
Software Engineering Technology | Optional co-op
Supply Chain Management - Global
Veterinary Assistant
Veterinary Technician
Virtualization and Cloud Computing
Visual Merchandising Arts
Welding and Fabrication Technician
Welding Engineering Technician - Robotics | Optional co-op
Welding Engineering Technology - Robotic Automation and Inspection | Optional co-op
Welding Techniques
Woodworking Technician | Optional co-op
`,
  },
  "st-clair": {
    bachelor: `
Applied Arts in Social Justice and Legal Studies
Business Administration (Information Communication Technology)
Nursing | BScN
`,
    diploma: `
Advanced Medical Esthetics Practitioner
Advertising and Marketing Communications Management
Animation 2D/3D
Architectural Technology
Autism and Behavioural Science
Biomedical Engineering Technology - Equipment and Devices
Border Services
Business
Business - Accounting
Business - Marketing
Business Administration - Accounting
Business Administration - Finance
Business Administration - Human Resources
Business Administration - Marketing
Cardiovascular Technology
Carpentry and Renovation Techniques
Chemical Laboratory Technology
Child and Youth Care
Civil Engineering Technology
Community and Justice Services
Computer Programming
Computer Systems Technician - Networking
Computer Systems Technology - Networking
Construction Engineering Technician
Construction Project Management
Culinary Management
Cybersecurity
Cybersecurity - Automobility
Cybersecurity Analytics - Automobility
Data Analytics
Dental Assisting - Level I and II
Dental Hygiene
Developmental Services Worker
Diagnostic Medical Sonography
Early Childhood Education
Educational Support
Electric Drive Vehicle Fundamentals
Electric Drive Vehicle Technician
Electrical Engineering Technician
Electrical Techniques
Electromechanical Engineering Technician - Robotics
Electromechanical Engineering Technology - Robotics
Esports Administration and Entrepreneurship
Event Management
Fashion Design Technician
Fitness and Health Promotion
General Arts and Science
Graphic Design
Greenhouse Technician
Heating, Refrigeration and Air Conditioning Technician
Hospitality - Hotel and Restaurant
Human Resources Management
Interior Design
International Business Management - Logistics Systems
Journalism
Landscape Horticulture
Liberal Arts
Mechanical Engineering Technician - Industrial (Millwright)
Mechanical Engineering Technology - Automotive Product Design
Mechanical Technician - CAD/CAM
Mechanical Techniques - Precision Metal Cutting
Media Convergence
Medical Laboratory Science
Medical Laboratory Technician
Mobile Applications Development
Motive Power Technician
Music Theatre Performance
Occupational Therapist Assistant / Physiotherapist Assistant
Office Administration - Executive
Office Administration - General
Office Administration - Health Services
Paralegal
Paramedic
Personal Support Worker
Pharmacy Technician
Plumbing Techniques
Police Foundations
Policing and Community Safety
Power Engineering Technician
Power Engineering Techniques
Powerline Technician
Practical Nursing
Pre-Service Firefighter Education and Training
Predictive Data Analytics
Project Management
Protection, Security and Investigation
Public Relations
Respiratory Therapy
Social Service Worker - Gerontology
Sport and Recreation Management
Strategic Project Management
Supply Chain Management
Tourism - Travel
Veterinary Technician
Welding Techniques
Woodworking Technician
`,
  },
  "trent": {
    bachelor: `
Anthropology
Artificial Intelligence
Business and Arts
Business and Science
Business Administration (BBA)
Child and Youth Studies
Communications
Computer Science
Criminology
English Literature
Gender and Social Justice
Journalism and Creative Writing
Law and Arts or Law and Business | Dual degree with Swansea
Media Studies
Philosophy
Policing and Community Well-Being
Psychology
Social Work
Sociology
Supply Chain Management
Teacher Education Stream
`,
    master: `
Management
`,
  },
  "maynooth": {
    bachelor: `
Accounting and Finance | BA
Accounting Finance and German Studies | BBA
Accounting, Finance and Spanish and Latin American Studies | BBA
Applied Social Studies | BA
Arts | BA
Biological and Geographical Sciences | BSc
Biomedical Science | BSc
Biotechnology | BSc
Business and Accounting | BBS
Business and Management | BBS
Business Management and Chinese Studies | BBA
Business Management and French Studies | BBA
Business Management and German Studies | BBA
Business Management and Global Cultures | BBS
Business Management and Spanish and Latin American Studies | BBA
Business with Sport Science | BSc
Community and Youth Work | BSocSc
Computer Science and Artificial Intelligence | BSc
Computer Science | BSc
Creative Writing and English | BA
Criminology | BA
Data Science | BSc
Early Childhood Teaching and Learning | BA
Economics | BSc
Engineering | BE
Entrepreneurship | BBS
Finance | BBS
Food Science and Human Nutrition | BSc
General Nursing | BSc
International Business and Chinese Studies | BBA
International Business and French Studies | BBA
International Business and German Studies | BBA
International Business and Global Cultures | BBS
International Business and Spanish and Latin American Studies | BBA
International Business | BBS
International Economics | BA
Law and Accounting | BCL
Law and Arts | BCL
Law and Business | BCL
Law and Criminology | BCL
Law and Languages | BCL
Law | LLB
Marketing and Chinese Studies | BBA
Marketing and French Studies | BBA
Marketing and German Studies | BBA
Marketing and Global Cultures | BBS
Marketing and Spanish and Latin American Studies | BBA
Marketing | BBS
Mathematics (With Education) | BSc
Mathematics and Computer Science (With Education) | BSc
Media Studies | BA
Music | BMus
Pharmaceutical and Biomedical Chemistry | BSc
Physics with Astrophysics | BSc
Primary Teaching | BEd
Product Design and Innovation | BSc
Psychology | BA
Psychology | BSc
Quantitative Finance | BSc
Robotics and Intelligent Devices | BSc
Science (With Education) | BSc
Science | BSc
Social Science | BSocSc
Sport Science and Health | BSc
Theoretical Physics and Mathematics | BSc
`,
    master: `
Accounting | MA
Adult and Community Education | MEd
Adult Guidance Counselling | MEd
Anthropology | MA
Applied Linguistics and Intercultural Studies | MA
Business Administration | MBA
Business Analytics | MSc
Business Management | MSc
Chinese Studies | MA
Classical Studies | MA
Climate Change | MSc
Community and Youth Work | MSocSc
Comparative Criminology and Criminal Justice | MA
Computer Science (Applied) | MSc
Computer Science (Software Engineering) | MSc
Consumer Insights and Branding Strategy | MSc
Contemporary Music Practices | MA
Creative Music Technologies | MA
Creative Writing | MA
Criminology and Criminal Justice | MA
Data Science and Analytics | MSc
Design for User Experience and Interaction | MSc
Design Innovation | MSc
Digital Innovation Management and Artificial Intelligence | MSc
Digital Marketing | MSc
Economics | MSc
Education | MEd
Educational Leadership and Management
English: Literatures of Engagement | MA
European History | MA
Finance | MSc
Geographical Information Systems and Remote Sensing | MSc
Geography | MA
Geography: Spatial Justice | MA
Global Legal Studies | LLM
Health Law | LLM
Hydroclimatology | MSc
Immunology and Global Health | MSc
Integrated Circuit Design | MEngSc
International Accounting with Management | MSc
International Business Law | LLM
International Business | MSc
International Development | MA
International Justice | LLM
International Peacebuilding, Security and Development Practice | MA
Irish and Local History | MA
Leadership, Management and Defence Studies | MA
Management to Transform Healthcare | MSc
Mathematical Science | MSc
Mathematics | MSc
Media and Digital Futures | MA
Medieval Irish Studies | MA
Music, Culture and Practice | MA
Nua-Ghaeilge | MA
Primary Education | Professional Master of Education
Psychology | MSc
Rights and Social Policy | MSocSc
Robotics and Embedded AI | MSc
School Guidance Counselling | MEd
Secondary Education | Professional Master of Education
Social Research | MSc
Social Work | MSocSc
Sound and Music Computing | MSc
Spanish and Latin American Studies | MA
Strategic Human Resource Management | MSc
Strategy and Innovation | MSc
Strategy, Leadership and Military History | MA
Supply Chain Management | MSc
TESOL and EMI | MA
Theoretical Physics and Mathematics | MSc
`,
  },
  "limerick": {
    bachelor: `
Aeronautical Engineering | BE or ME
Applied Languages | BA
Applied Physics | BSc
Architecture | BArch
Artificial Intelligence and Machine Learning | BSc or MSc
Arts | BA
Biological and Chemical Sciences (Common Entry)
Biology with Physics Chemistry or Agricultural Science | BSc (Education)
Biomedical Engineering | BE or ME
Biomedical Science | BSc
Bioscience | BSc
Business Studies | BBS
Chemical and Biochemical Engineering | BE or ME
Civil Engineering | BE or ME
Common and Civil Law | LLB
Computer Games Development | BSc
Computer Science Common Entry
Computer Systems | BSc
Construction Management and Engineering | BSc
Contemporary Dance | BA
Criminal Justice | BA
Cyber Security and IT Forensics | BSc
Design and Manufacture | BE
Digital Mechatronic Engineering | BE or ME
Economics
Economics and Mathematics | BSc
Electrical Engineering | BE or ME
Electronic and Computer Engineering | BE or ME
Engineering (Common Entry)
English
Environmental Science | BSc
Equine Science | BSc
European Studies | BA
Exercise and Health Fitness Management | BSc
Financial Mathematics | BSc
Food Science and Health | BSc
French
Gaeilge
Geography
German
Global Politics | BA
Graphics and Construction Technology | BEd
Graphics, Engineering and Technology | BEd
History
Immersive Bioscience and Biotherapeutics | BSc or MSc
Immersive Software Engineering | BSc or MSc
Industrial Biochemistry | BSc
Interaction Design | BSc
International Business | BA
Irish Dance | BA
Irish Music | BA
Japanese
Journalism and Digital Communication | BA
Languages | BEd
Law and Accounting | BA
Law and Cyber Security | LLB
Law Plus | LLB
Linguistics with TESOL
Mathematical Sciences | BSc
Mathematics
Mathematics (Common Entry)
Mathematics and Computer Science | BSc (Education)
Mathematics and Physics | BSc
Mechanical Engineering | BE or ME
Medicine | Graduate Entry
Midwifery | BSc
Music and Dance
Music | BA
Music, Media and Performance Technology | BSc
Nursing (General) | BSc
Nursing (Intellectual Disability) | BSc
Nursing (Mental Health) | BSc
Occupational Therapy | BSc
Paramedic Studies | BSc
Pharmaceutical and Industrial Chemistry | BSc
Physical Education | BSc
Physical Science with Chemistry and Physics | BSc
Physics (Common Entry)
Physiotherapy | BSc
Politics and International Relations
Product Design and Technology | BSc
Psychology
Psychology and Sociology | BA
Psychology | BSc
Public Administration and Leadership
Social Sciences | BSc
Sociology
Spanish
Speech and Language Therapy | BSc
Sport and Exercise Sciences | BSc
Technology Management | BSc
Undergraduate Entry Medicine | BMBS
Voice | BA
`,
    master: `
Accounting | MSc
Advanced Healthcare Practice | MSc
Advanced Practice (Midwifery) | MSc
Advanced Practice (Nursing) | MSc
Aeronautical Engineering | MSc
Applied Linguistics (International) | MA
Applied Physics | MSc
Applied Social Data Analytics | MSc
Applied Sports Coaching | MSc
Artificial Intelligence and Machine Learning | MSc
Artificial Intelligence | MSc (Online)
Biomedical Device Materials | MSc
Biomolecular Science | MSc (Online)
Bioprocessing | MSc (Online)
Business Administration | Executive MBA
Business Analytics | MSc
Chemical and Biochemical Engineering | MSc
Civil Engineering | MSc
Classical String Performance | MA
Clinical and Community Psychology | MSc
Communications, Emerging Technologies and Industry Practices | MSc
Community Music | MA
Community Research | MA
Composition and Creative Music Practice | MA
Computer Vision and Artificial Intelligence | MEng
Creative Writing | MA
Cyber Security | MEng
Dance Performance | MA
Dance Studies | MA
Data Science and Statistical Learning | MSc
Design for Health and Wellbeing | MSc
Economics and Policy Analysis | MSc
Edge Computing | MEng
Education - School Leadership | MEd
Education | MEd
Educational Leadership (International) | MEd
Energy Science and Engineering | MSc
Engineering Practice | MSc
English | MA
Ethnochoreology | MA
Ethnomusicology | MA
European Politics and Governance | MA
European Studies (Double Degree) | MA
Finance | MSc
Functional Foods and Product Development | MSc
Gaeilge | MA
Guidance Counselling and Lifespan Development | MA
Health Informatics | MSc
Health Professions Education | MSc
History of Family (Online) | MA
History of Family | MA
History | MA
Human Nutrition and Dietetics | MSc
Human Resource Management (International) | MSc
Human Resource Management | MSc
Infection Prevention and Control Leadership | MSc
Insurance and Risk Management | MSc
Interaction and Experience Design | MA or MSc
International Commercial Law | LLM
International Management | MSc
International Studies | MA
Irish and Global Conflict History | MA
Irish Traditional Music Performance | MA
Journalism and Digital Communication | MA
Law (General) | LLM
Law, Human Rights in Criminal Justice (Online) | LLM or MA
Law, Human Rights in Criminal Justice | LLM or MA
Learning, Teaching and Assessment in Higher Education | MA
Local History | MA
Machine Learning for Finance | MSc (Online)
Management | MSc
Marketing, Consumption and Society | MSc
Master of Landscape Architecture | MLA
Mathematical Modelling | MSc
Mechanical Engineering | MSc
Mechatronics | MEng
Mental Skills and Mental Health in Sports and Exercise | MSc
Migration Studies | MA
Molecular and Analytical Biosciences | MSc
Music Therapy | MA
Nursing (Dementia Care) | MSc
Nursing (Older Person) | MSc
Nursing (Palliative Care) | MSc
Nursing (Perioperative Care) | MSc
Nursing (Psychosocial Interventions in Mental Health Care) | MSc
Nursing (Respiratory Care) | MSc
Nursing | MSc
Occupational Therapy (Professional Qualification) | MSc
Peace and Development Studies | MA
Perinatal Mental Health | MSc
Physiotherapy (Professional Qualification) | MSc
Politics | MA
Professional Master of Education | PME
Project and Programme Management | MSc (Online)
Project Management | MSc
Psychological Science | MSc (Psychology)
Psychology of Global Mobility, Inclusion and Diversity in Society, Erasmus Mundus | MSc
Psychology | MA (Conversion)
Public Health | MSc
Public History and Cultural Heritage | MA
Ritual Chant and Song | MA
Social Work | MA
Sociology (Youth, Community and Social Regeneration) | MA
Sociology and Data Analytics | MSc
Software Development: International Systems | MSc
Software Engineering | MSc
Songwriting | MA
Speech and Language Therapy (Professional Qualification) | MSc
Sport, Exercise and Performance Psychology | MSc
Sports Performance | MSc
Strategic Quality Management, Lean Sigma Systems | MSc
Supply Chain Operations | MSc (Online)
Sustainability and Climate Futures | MSc
Teaching English to Speakers of Other Languages | MA
Teaching Foreign Languages in a Multicultural Environment (TELME) | MA
Technical Communication and E-Learning | MA
Translation | MA
Urban Design and Climate Resilience | MSc
Work and Organisational Psychology / Work and Organisational Behaviour | MSc
`,
  },
  samk: {
    bachelor: `
Data Engineering (Artificial Intelligence) | Bachelor of Engineering
International Business | Rauma
International Tourism Management | Pori
Logistics | Bachelor of Engineering
Mechanical Engineering | Bachelor of Engineering
Mechatronics | Bachelor of Engineering
Nursing | Pori, 3.5 years
Physiotherapy | Bachelor of Health Care
`,
    master: `
Sustainable Business Management
Tourism and Business Management
`,
  },
  "university-of-turku": {
    bachelor: `
Information and Communication Technology
Sustainable and Social Entrepreneurship
`,
    master: `
East Asian Studies
Education and Learning
Futures Studies
Immunology
Inequalities, Interventions and New Welfare State
`,
  },
  vamk: {
    bachelor: `
Energy Technology
Industrial Engineering
Information Technology
International Business
Nursing | 3.5 years
`,
    master: `
Crisis Leadership and Innovation
Energy Storage Systems
International Business Management | 1.5 years
Project Management | 1.5 years
`,
  },
  "tampere-university": {
    bachelor: `
Computing Sciences and Electrical Engineering | Science and Engineering
Materials Science | Science and Engineering
Natural Sciences and Mathematics | Science and Engineering
`,
    master: `
Civil Engineering, AI in Civil Engineering
Civil Engineering, Urban Systems Engineering
Data Science
Embedded Systems
Game Studies
Human-Technology Interaction
Information Security
International Security
Peace, Mediation and Conflict Research
Public and Global Health
Security Governance
Sustainable Architecture
Sustainable Business Management
Teaching, Learning and Media Education
Transformative Urban and Regional Governance
Transforming Societies
`,
  },
  hamk: {
    bachelor: `
Early Childhood Education and Care
International Business | Valkeakoski or online
Mechanical Engineering and Production Technology
Nursing | Bachelor of Health Care
Smart and Sustainable Design
`,
    master: `
Management in Sustainable Business
Sustainable Urban Design
`,
  },
  ...italyCourses,
  ...guideCourses,
};
