/**
 * What students type, what it is called in course titles, and what is close to it.
 * One topic per line: words typed | words in titles that mean the same | words in titles that are related.
 * Words match from their start ("econom" finds Economics). A title word ending in "." must match whole.
 * Add a line, or a word to a line, whenever a search should find more.
 */
export const topics = `
nursing, nurse, nurses, gnm, anm, bscn | nursing, nurse | midwifery, health care, healthcare, personal support worker, paramedic, public health, global health, infection prevention, dementia
mbbs, md, doctor, physician, surgeon, surgery, neet | mbbs, medicine and surgery, medicine graduate, undergraduate entry medicine | medicine, medical, nursing, paramedic, biomedical, health, pharmac, dent, physiotherap, neuroscience, immunology
medicine, medical, medico | medicine, medical, mbbs | nursing, biomedical, health, pharmac, dent, physiotherap, neuroscience, immunology
dentist, dentistry, dental, bds | dent | medicine, medical laboratory, health
physiotherapy, physio, physiotherapist, physical therapy, bpt, mpt | physiotherap | occupational therap, sport and exercise, sports medicine, massage, fitness, physical activity, health care
pharmacy, pharmacist, pharma, pharmacology, bpharm, mpharm | pharmac, drug | medicinal, biotech, biochem, chemistry, biomedical
midwife, midwifery | midwif | nursing
health, healthcare, health care, hospital, wellness, wellbeing | health, wellbeing, care | nursing, medicine, medical, physiotherap, therap, nutrition, paramedic, fitness, sport and exercise
paramedic, ambulance, emergency | paramedic, emergency, acute care | nursing, firefighter, disaster, health
radiology, radiographer, sonography, xray, imaging | sonography, imaging | medical laboratory, biomedical, cardiovascular
lab technician, laboratory, mlt, dmlt, pathology | laborator | biomedical, biochem, microbio, health
psychology, psychologist, counselling, counseling, counsellor, therapist, mental health | psycholog, counsell, psychotherap, mental health, psychosex | cognitive, social work, behaviour, neuroscience, therap
nutrition, dietician, dietitian, dietetics, diet | nutrition, dietetic, food science | health, food
vet, veterinary, animal, animals | veterinar, animal, equine, pet. | agricultur, biology, wildlife
caregiver, carer, care worker, elderly care, old age care | personal support, care, dementia, older person, gerontolog | nursing, social service, health
beauty, beautician, makeup, esthetics, cosmetology, spa, salon | esthet, massage | wellbeing, health and fitness
it, information technology, mca, bca, computer application, computer applications | information technology, it., ict., information and communication technolog, computer | software, data, cyber, network, cloud, programming, digital
computer, computers, computing, cs, cse, computer science, computer engineering | comput | software, information technolog, data science, artificial intelligence, cyber, programming, informatic
software, coding, coder, programming, programmer, developer, app development, web development, web, app, apps, full stack | software, programming, applications development, comput | information technolog, game, user experience, data, artificial intelligence
ai, artificial intelligence, chatgpt | artificial intelligence, ai. | machine learning, data science, robotic, cognitive science, comput
ml, machine learning, deep learning | machine learning, artificial intelligence, ai. | data science, robotic, analytics
data, data science, data scientist, big data, analytics, data analyst, analyst | data, analytic | statistic, business informatics, artificial intelligence, machine learning, quantitative
cyber, cybersecurity, cyber security, ethical hacking, hacker, hacking, information security | cyber, information security | network, computer, forensic, security
cloud, devops, networking, network, telecom, telecommunication, telecommunications | cloud, network, telecommunication, communications engineering, wireless | information technolog, comput, cyber, internet
game, games, gaming, esports, video games | game, esports | animation, virtual production, design, software, media
animation, vfx, 3d, cartoon, multimedia, visual effects | animation, multimedia | virtual production, game, design, media, art., digital
ux, ui, user experience, product design | user experience, interaction design, human technology, product design | design, digital
robotics, robot, automation, plc, mechatronics, mechatronic | robot, automat, mechatronic, autonomous | mechanical, electrical, electronic, artificial intelligence, embedded, control systems
engineering, engineer, engineers, btech, mtech, be, polytechnic | engineering, mechatronic | technolog, technician, comput, robot, construction, architect
mechanical, mechanic, machinist, fitter, cnc, production engineering | mechanical, machin, millwright, manufactur, cnc, production technology | industrial, automotive, motive power, mechatronic, robot, welding, engineering
automobile, automotive, car, cars, vehicle, auto, ev, electric vehicle, truck | automotive, motive power, vehicle, automobility | mechanical, electric, transport, energy storage
electrical, electrician, eee | electric | electronic, energy, power, embedded, automation
electronics, electronic, ece, embedded, vlsi, semiconductor, chip | electronic, embedded, circuit | electrical, communications engineering, telecommunication, robot, computer systems
civil, civil engineering, construction, builder, structural, site engineer, quantity surveying | civil, construction, structural, building, infrastructure | architect, urban, carpentry, plumb, geoengineering, environmental engineering
architecture, architect, barch, march, urban planning, town planning | architect, urban, landscape | building, interior design, civil, construction, heritage, design
interior, interior design, decoration, decorator | interior | architect, design, visual merchandising
aerospace, aeronautical, aircraft, space, rocket, aeronautics | aerospace, aeronautic, astronaut, space., aviation | mechanical, astrophysic, engineering
pilot, aviation, airline, airlines, airport, cabin crew, air hostess, flying | aviation, aeronautic | aerospace, tourism, hospitality, transport, logistic
marine, merchant navy, ship, ships, shipping, maritime, navy, naval, sailor, boat, yacht | marine, maritime, naval, yacht | logistic, transport, ocean, mechanical
chemical, chemical engineering, process engineering | chemical, process engineering, process chemistry | chemistry, bioproduct, materials, pharmac, biochem
energy, renewable, solar, wind energy, oil, gas, petroleum, power | energy, power, renewable | electric, environment, sustainab, nuclear, climate
environment, environmental, climate, sustainability, sustainable, ecology, green, water | environment, sustainab, climate, ecolog, water, green. | energy, geograph, biolog, circular, forest
mining, geology, geologist, earth science, geophysics | mining, mineral, geolog, geophysic, geoscien, geoenvironment, earth, volcan | geograph, environment, civil
materials, nanotechnology, metallurgy, nano | material, nano | chemistry, physics, engineering
biotech, biotechnology, genetics, microbiology, molecular biology, life science, life sciences | biotech, genetic, microbi, molecular, bioscien, life science, biologic, bioprocess | biology, biomedical, biochem, bioinformatic, pharmac, immunolog
biology, biologist, zoology, botany | biolog, bioscien, ecolog | biotech, biochem, marine, environment, animal, life science
biomedical, biomedical engineering, bioengineering | biomedical, bioengineering, bioinformatic | biotech, medical, health, neuroscience
chemistry, chemist | chemi | biochem, pharmac, molecular, materials
physics, physicist, astronomy, astrophysics | physic, astro | mathematic, space, engineering physics, photonic, quantum
maths, math, mathematics, statistics, statistician | mathemat, statistic, stochastic | data, quantitative, actuar, econom, physics
science, sciences, bsc | science | biolog, chemi, physic, mathemat
agriculture, farming, agri, farm, horticulture, gardening, dairy, bsc agriculture | agricultur, horticultur, greenhouse, landscape, agri | food, forest, animal, environment, plant
forestry, forest | forest | environment, ecolog, renewable
food technology, food science, food | food, gastronom | nutrition, culinary, agricultur, restaurant, baking
business, bba, commerce, bcom, bms, entrepreneurship, entrepreneur, startup, start up | business, commerce, entrepreneur | management, marketing, finance, accounting, econom, administration
mba, pgdm, executive mba | business administration, mba, business management, international business, management | leadership, finance, marketing, business
management, manager, managing | management, administration, leadership | business
project management, project manager | project management, project | management, construction management
marketing, digital marketing, seo, social media, advertising, sales, branding | marketing, advertis, social media, branding, public relations | business, communication, media, consumer, e business
finance, financial, fintech, investment, stock market, cfa | financ, fintech, quantitative | accounting, econom, banking, business analytics, insurance
accounting, accountancy, accounts, accountant, ca, acca, cpa, bookkeeping, tally, tax, audit | account, bookkeep, payroll | finance, business, econom
banking, bank, insurance | bank, insurance, financ | accounting, econom, risk
economics, economy, economist | econom | finance, business, politic, development
hr, hrm, human resource, human resources | human resource | management, business, office administration, leadership
supply chain, logistics, warehouse, procurement, transport, transportation, operations | supply chain, logistic, transport | business, industrial, operation, maritime, management
industrial, industrial engineering, industrial management | industrial | mechanical, supply chain, management engineering, production
hospitality, hotel, hotel management, hotels, bhm, resort, restaurant | hospitality, hotel, restaurant, culinary | tourism, event, baking, food, service management
tourism, travel, tour, tourist | tourism, travel | hospitality, event, aviation, heritage, outdoor
event, events, event management, wedding planner | event | hospitality, tourism, marketing, public relations
cooking, cook, chef, culinary, baking, bakery, pastry, baker, kitchen | culinary, baking, pastry, restaurant | hospitality, food, gastronom, hotel
law, lawyer, legal, llb, llm, advocate, attorney | law, legal, llb., llm. | criminolog, justice, human rights, politic, paralegal, governance
criminology, police, crime, policing, forensic, forensics, detective | crimin, polic, forensic, justice | law, security, investigation, border
politics, political science, international relations, diplomacy, government, governance, ias, upsc, public administration | politic, international relations, governance, diplomatic, public administration, public policy, global politics | law, econom, peace, security, development, european studies
security, defence, military, army | security, defence, military | cyber, polic, peace, politic
social work, social worker, msw, ngo, community, social | social, community | youth, human services, development, sociolog, counsell, wellbeing
sociology, anthropology, social science, social sciences | sociolog, anthropolog, social | community, politic, gender, cultur, psycholog
teaching, teacher, education, bed, med, tutor, professor | teach, educat, pedagog | learning, childhood, tesol, guidance
childcare, child care, early childhood, kindergarten, nursery, preschool, ecce, children, child | child, early years, early learning | education, teach, youth
journalism, journalist, media, mass communication, reporter, news, bjmc | journalis, media, communication | film, radio, public relations, writing, advertis
film, filmmaking, cinema, photography, video, acting, theatre, theater, drama | film, theatre, performance, virtual production, media | arts, music, broadcast, radio, animation
music, singing, singer, dance, dancer, dj | music, dance, voice, sound, audio | performance, arts, theatre
art, arts, fine art, fine arts, painting, bfa, drawing | art., arts, visual arts | design, humanities, creative, music, heritage
design, designer, graphic, graphics, graphic design | design, graphic | animation, art., architect, user experience, visual
fashion, textile, fashion design, clothing | fashion, visual merchandising | design, arts
history, archaeology, heritage, museum | histor, archaeolog, heritage, ancient, classic, medieval | cultur, arts, anthropolog
literature, writing, english literature, language, languages, linguistics, translation, translator, interpreter | literature, language, linguistic, writing, interpreting, english studies | humanities, cultur, communication, tesol
humanities, philosophy, culture, ba | humanit, philosoph, cultur, arts | histor, literature, social, language
sports, sport, fitness, gym, coach, coaching, physical education, athlete, football, cricket | sport, fitness, exercise, physical education, physical activity, coaching | physiotherap, outdoor, recreation, health
outdoor, adventure, nature, guide | outdoor, adventure, recreation | tourism, sport, wellbeing
plumbing, plumber | plumb | construction, heating
welding, welder, fabrication | weld | mechanical, construction
carpentry, carpenter, woodwork, furniture | carpent, woodwork | construction, interior
hvac, refrigeration, air conditioning, ac technician | heating, refrigeration | electric, plumb, energy
truck driver, driver, driving, heavy equipment | motive power, trucking, transport | logistic
electric vehicles, battery, batteries | electric drive vehicle, energy storage | electric, energy
office, clerk, secretary, receptionist, admin, administration | office administration, administration | business, management
firefighter, fire, safety, fire safety, disaster | firefighter, safety, disaster, hazard, risk | paramedic, environmental, security
immunology, virology, biochemistry, neuroscience, neurology | immunolog, biochem, neurosci, microbio | biomedical, biotech, medicine
peace, human rights, development, development studies | peace, human rights, development, justice | politic, law, international relations
international business, global business, export, import, foreign trade | international business, global business, commerce, european economy | business, econom, supply chain
`;

/** Words that say nothing about the subject, so they never stand in the way of a result. */
export const filler =
  "a an and about after am any apply applying admission admissions are as at available be because best bea book by can cheap cheapest class college colleges completed cost costs country countries course courses degree degrees details do does doing done eligibility fee fees field find for free from full get give go going good govt government guidance have help hello hi how i if in india indian indians info information intake interested into is it's join jobs job career careers kind know like list looking low lowest me months my name near need new no of offer offered offers on online open option options or our out pathway pass passed plan please program programme programmes programs provide pursue rate related salary school schools search see seat seats settle short show some student students study studying subject subjects suitable take taught teach tell that the their them there these this time to top tuition under universities university uni up us want wanted what where which who why will wish with without work working would year years you your 10th 12th 2026 2027 2028 ielts toefl pte visa abroad foreign overseas scholarship scholarships part full affordable budget stay pr permit spouse gap marks percentage medium plus two".split(" ");
