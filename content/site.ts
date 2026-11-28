export const academy = {
  name: "Jamaica Diaspora Mentorship Academy",
  short: "JDMA",
  motto: "Jamaica Diaspora Empowers Tomorrow; One Mentee at a Time.",
  mission:
    "The JDMA empowers Jamaican youth by matching them with diaspora mentors, fostering development through virtual mentorship sessions, leveraging diaspora resources and experience.",
  email: "gjdceducation@gmail.com",
  mentorForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSdplHu1tLF9wt2c3qTRW2S9CAZ4Jydh_Gr_QAlufgfWjMlFFA/viewform",
  menteeForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSflsH_DPMAJWx2sgghp2QS1t1t3RI1Ardu4KjjLWAMCiOpngQ/viewform",
  youtube: "https://www.youtube.com/@JamaicaDiasporaMentorshipAcade",
  donate: "https://www.gofundme.com/f/jamaica-diaspora-mentorship-academy",
  logbook:
    "https://docs.google.com/document/d/1V2Mgx3z7F1USYp7JxF5jBRKNitU6ZJEhsQzEeBcbucY/edit",
  drive:
    "https://drive.google.com/drive/folders/1cHGTMWBsIwo8BbiLlegfWAmbAeU5j3Zy?usp=sharing",
  founderLinkedIn: "https://www.linkedin.com/in/sondre-colly/",
  gjdc: "https://mfaft.gov.jm/site/elected-members-2/",
  natalieSite: "https://www.nataliesmithleadershipandtalentdevelopment.com/ebooks",
  natalieYoutube: "https://www.youtube.com/@nataliesmithleadershiptalent",
  groceryList: "https://grocerylistjamaica.com",
  pilotYear:
    "https://jis.gov.jm/jamaica-diaspora-mentorship-academy-concludes-impactful-milestone-pilot-year/",
} as const;

export const nav = [
  { href: "/advisory-board", label: "Advisory Board" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/news", label: "News" },
  { href: "/logbooks", label: "Logbooks" },
  { href: "/resources", label: "Resources" },
  { href: "/faq", label: "FAQ" },
] as const;

export const path = [
  {
    title: "Application",
    text: "A mentor or mentee fills out the form for their role.",
  },
  {
    title: "Information session",
    text: "The academy meets the applicant one to one.",
  },
  {
    title: "Ethics agreement",
    text: "Mentors complete the code of ethics before training.",
  },
  {
    title: "Onboarding",
    text: "Training uses the academy’s concept paper and the onboarding kits.",
  },
  {
    title: "Matching",
    text: "The advisory board matches mentors and mentees from the preferences each group has stated, as far as that is possible.",
  },
  {
    title: "Monthly sessions",
    text: "Pairs meet for one hour on Zoom or Teams. An adult is in the space. Deliverables come before the meeting.",
  },
  {
    title: "Log and gatherings",
    text: "Mentors keep a logbook. The academy holds quarterly workshops and seasonal events.",
  },
  {
    title: "End of year",
    text: "The advisory board reviews the year and agrees a follow-up plan.",
  },
] as const;

export const launchRecord = [
  "Fill out the mentor application form.",
  "One-to-one informational meeting.",
  "Soft launch, 18–19 June 2024, at the 10th Biennial Diaspora Conference in Montego Bay.",
  "Code of ethics agreement for mentors.",
  "Mentor onboarding and training, using the concept paper.",
  "The advisory board matches pairs from stated preferences, and conducts monthly randomized check-ins with mentees, parents or guardians, and a third-party contact.",
  "Hard launch, September 2024.",
  "Monthly one-hour meetings. The first three deliverables are a CV, a cover letter, and a mentor regional portfolio, adapted to the mentee. Later deliverables are personal. Goal setting and personal development sit inside this step.",
  "Mentors keep a logbook of meeting dates and times, deliverables, and commentary.",
  "Quarterly knowledge sharing: mentor meet-ups and workshops.",
  "Seasonal gatherings: Christmas, Easter, and the graduation or prize-giving.",
  "End-of-year mentee evaluations and a follow-up plan with the advisory board, covering consistency, ownership of sessions, punctuality, and the quality of deliverables and bi-monthly reports.",
] as const;

export const stars = [
  {
    name: "Gold",
    points: [
      "No missed sessions",
      "Deliverables of an exceptional standard",
      "Takes ownership of goals",
      "Communicative",
      "Bi-monthly reports of exceptional quality",
    ],
  },
  {
    name: "Silver",
    points: [
      "Fewer than three missed sessions",
      "Deliverables of a high standard",
      "Some goals met",
      "Responsive",
      "Bi-monthly reports of high quality",
    ],
  },
  {
    name: "Bronze",
    points: [
      "More than three missed sessions",
      "Deliverables submitted",
      "Goals met",
      "Responsive",
      "Bi-monthly reports submitted",
    ],
  },
] as const;

export const boardRole = [
  "Shortlist mentors, then match them with mentees according to the stated preferences of both groups, as far as that is possible.",
  "Follow up, and make randomized check-ins with mentees, parents or guardians, and stakeholders.",
  "Lead quarterly workshops.",
  "Hold the end-of-year meeting, and ad hoc council meetings when a decision is needed.",
  "Assist with stakeholder relationships.",
  "Handle emerging challenges.",
  "Look after the academy’s sustainability.",
] as const;

export type Member = {
  name: string;
  role: string;
  place: string;
  bio: string;
};

export const members: Member[] = [
  {
    name: "Dr. Sandra Colly-Durand",
    role: "Founder and Managing Director",
    place: "France",
    bio: "Education Sector Lead for the Global Jamaica Diaspora Council. She conceived and established the academy, has held professorial and director-of-pedagogy roles, volunteers on UNESCO projects in education and communication, and co-founded and co-edits Jamaicans Across Continental Europe.",
  },
  {
    name: "Dr. Rose de Vrieze-McBean",
    role: "European representative, Global Jamaica Diaspora Council",
    place: "Belgium",
    bio: "Senior lecturer at Breda University of Applied Sciences. She moderated the inaugural diaspora conference for continental Europe, and co-founded and co-edits Jamaicans Across Continental Europe.",
  },
  {
    name: "Mrs. Elizabeth Mullings-Smith",
    role: "Development Lead, Global Jamaica Diaspora Council",
    place: "United Kingdom",
    bio: "Managing Principal with more than two decades in civil engineering and environmental management consultancy. She shapes strategy for the Council’s development work.",
  },
  {
    name: "Ms. Jennifer Richard-Wilson",
    role: "Educator and mentor",
    place: "Zhejiang Province, China",
    bio: "A certified educator, mentor, and published author. Her work is in lifelong learning and in guiding people on their paths.",
  },
  {
    name: "Ms. Karen Brown",
    role: "President, Elementary Teachers’ Federation of Ontario",
    place: "Canada",
    bio: "Founder and president of SMILE, Single Mothers Inspiring Leadership in Education, which offers up to ten bursaries of $1,000 for single mothers in Canada and Jamaica.",
  },
  {
    name: "Naomi Garrick",
    role: "Chief executive, Garrick Communications Ltd",
    place: "",
    bio: "A personal-branding practitioner whose firm works with companies, entrepreneurs, and executives. She is an international speaker, a leadership contributor for Entrepreneur Magazine, and the author of four books.",
  },
  {
    name: "Miguel Anthony Melbourne",
    role: "Founder, Melbourne Motivation",
    place: "United States",
    bio: "An entrepreneur from Jamaica’s Blue Mountains. He is co-founder of Flip Floss, chief strategy officer for Pathway To Purpose, and president of the Content Gap Primary Past Student Association. Melbourne Motivation, founded in 2021, recognises emerging Caribbean youth leadership.",
  },
  {
    name: "Kerry Badaloo",
    role: "President, UK chapter, Glenmuir High Alumni Association",
    place: "United Kingdom",
    bio: "Her work has included medical practice, hospital administration, education, sales, marketing, and authorship. She began a breakfast initiative for students in need and supports the school’s track and field team.",
  },
  {
    name: "Anthony Grant",
    role: "Advisory board member since July 2025",
    place: "United States",
    bio: "A PhD candidate in Social Policy at Brandeis University, concentrating on economic and racial equity. He worked in college admissions counseling for 15 years before the doctorate, and advises the board on the arts, education, and the policies it navigates.",
  },
];

export const sponsors = [
  {
    name: "Ministry of Foreign Affairs and Foreign Trade",
    note: "Partner to the academy’s launch and public work.",
  },
  {
    name: "Ministry of Education, Skills, Youth and Information",
    note: "Partner on matching, oversight, and the programme with schools.",
  },
  {
    name: "Global Jamaica Diaspora Council",
    note: "The founder serves as its Education Sector Lead.",
  },
  {
    name: "Opportunity Access Inc.",
    note: "Named among the academy’s sponsors.",
  },
  {
    name: "VM Foundation",
    note: "Allocated a small grant.",
  },
] as const;

export const faqs = [
  {
    q: "What is the Jamaica Diaspora Mentorship Academy?",
    a: "JDMA connects Jamaican youth, ages 12–19 and grades 6–13, with professionals from the Jamaican diaspora. They meet virtually. The work includes CVs, goal-setting, personal development, and the other deliverables agreed for that mentee.",
  },
  {
    q: "What is the mission and the motto?",
    a: "The mission is to empower Jamaican youth by matching them with diaspora mentors through virtual mentoring sessions. The motto is “Jamaica Diaspora Empowers Tomorrow; One Mentee at a Time.”",
  },
  {
    q: "When did JDMA launch?",
    a: "The soft launch was 18–19 June 2024 at the 10th Biennial Diaspora Conference in Montego Bay. The official launch was 28 October 2024, a hybrid event in Kingston with the Ministry of Foreign Affairs and Foreign Trade and the Ministry of Education, Skills, Youth and Information.",
  },
  {
    q: "How many people were in the first cohort?",
    a: "At launch, 80 mentors, 77 of them based in the diaspora, were matched with 86 mentees. The academy has since onboarded 91 mentors, and its published aim is to reach more than 200 mentees within two years of the unveiling.",
  },
  {
    q: "How does mentoring work?",
    a: "The published sequence is application, an information session, an ethics agreement, training, matching, monthly virtual sessions, logs and quarterly events, seasonal events, and an end-of-year evaluation.",
  },
  {
    q: "What do mentees do?",
    a: "Mentees complete deliverables such as a CV, a cover letter, a portfolio, personal goals, and a development plan. Mentors hold monthly sessions and keep a logbook. The academy follows the work through quarterly check-ins and a final evaluation.",
  },
  {
    q: "How is the programme overseen?",
    a: "The advisory board, described as a 10-member panel, vets mentors, makes randomized check-ins, leads workshops, and works to the due-diligence practice agreed with the Ministry of Education, Skills, Youth and Information. The academy also follows the common code of ethics of the EMCC, the ICF, and SF Coach.",
  },
  {
    q: "What is the Star Mentee system?",
    a: "Gold means no missed sessions, exceptional deliverables, and a mentee who takes ownership of the goals. Silver means fewer than three missed sessions and work of a high standard. Bronze means more than three missed sessions, with deliverables still submitted.",
  },
  {
    q: "Who are the partners?",
    a: "The Ministry of Foreign Affairs and Foreign Trade, the Ministry of Education, Skills, Youth and Information, the Global Jamaica Diaspora Council, Opportunity Access Inc., and the VM Foundation, which provided a small grant.",
  },
  {
    q: "How can an organisation help?",
    a: "The academy has asked for scholarships, laptops and other technology, programme materials, phone plans, badges, and funding. Write to gjdceducation@gmail.com.",
  },
  {
    q: "How do I apply?",
    a: "Use the mentor form or the mentee form. The published path after the form is an information session, an ethics agreement, onboarding, and matching.",
  },
  {
    q: "Who founded the academy?",
    a: "Dr. Sandra Colly-Durand, Education Sector Lead for the Global Jamaica Diaspora Council, and Founder and Managing Director of the academy.",
  },
] as const;
