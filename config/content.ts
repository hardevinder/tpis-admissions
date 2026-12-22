/**
 * Editorial content for the admissions portal.
 * Facts are drawn from config/school.ts sources; wording is original.
 */
import type { StaticImageData } from "next/image";

import mainBuilding from "@/public/images/campus/main-building.webp";
import courtyard from "@/public/images/campus/school-courtyard.webp";
import schoolBuilding from "@/public/images/campus/school-building.webp";
import sportsGround from "@/public/images/campus/sports-ground.webp";
import smartClass from "@/public/images/campus/smart-class.webp";
import computerLab from "@/public/images/campus/computer-lab.webp";
import reception from "@/public/images/campus/reception.webp";

import morningAssembly from "@/public/images/life/morning-assembly.webp";
import schoolBand from "@/public/images/life/school-band.webp";
import choir from "@/public/images/life/choir-performance.webp";
import choirBlue from "@/public/images/life/choir-blue.webp";
import culturalProgramme from "@/public/images/life/cultural-programme.webp";
import dancePerformance from "@/public/images/life/dance-performance.webp";
import facultyDay from "@/public/images/life/faculty-cultural-day.webp";
import musicClass from "@/public/images/life/music-class.webp";
import athletics from "@/public/images/life/sports-athletics.webp";
import cricketBatting from "@/public/images/life/sports-cricket-batting.webp";
import cricket from "@/public/images/life/sports-cricket.webp";
import houseDrill from "@/public/images/life/house-drill.webp";
import houseTeams from "@/public/images/life/house-teams.webp";
import greenHouse from "@/public/images/life/green-house-assembly.webp";
import studentsClose from "@/public/images/life/students-assembly-close.webp";
import studentsSinging from "@/public/images/life/students-singing.webp";
import heritageDay from "@/public/images/life/heritage-day.webp";
import waterPlay from "@/public/images/life/pre-primary-water-play.webp";
import splash from "@/public/images/life/pre-primary-splash.webp";
import plantation from "@/public/images/life/plantation-drive.webp";
import greenDay1 from "@/public/images/life/green-day-1.webp";
import greenDay2 from "@/public/images/life/green-day-2.webp";
import miniMarvels from "@/public/images/life/mini-marvels-show.webp";
import talentSoldier from "@/public/images/life/talent-show-soldier.webp";
import talentDoctor from "@/public/images/life/talent-show-doctor.webp";

import awardCeremony from "@/public/images/people/award-ceremony.webp";
import principalPhoto from "@/public/images/people/principal.webp";

import faithHouse from "@/public/images/houses/faith.webp";
import blessingHouse from "@/public/images/houses/blessing.webp";
import beliefHouse from "@/public/images/houses/belief.webp";
import commitmentHouse from "@/public/images/houses/commitment.webp";

import { admissionSession, enquiryClassRange, school } from "./school";

export const images = {
  mainBuilding,
  courtyard,
  schoolBuilding,
  sportsGround,
  smartClass,
  computerLab,
  reception,
  morningAssembly,
  schoolBand,
  choir,
  culturalProgramme,
  dancePerformance,
  musicClass,
  athletics,
  cricketBatting,
  houseTeams,
  studentsClose,
  waterPlay,
  greenDay1,
  awardCeremony,
  principalPhoto,
};

export const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#academics", label: "Academics" },
  { href: "/#campus", label: "Campus" },
  { href: "/#school-life", label: "School Life" },
  { href: "/#admissions", label: "Admissions" },
  { href: "/#faq", label: "FAQs" },
  { href: "/#contact", label: "Contact" },
] as const;

export const whyChoose = [
  {
    icon: "BookOpen",
    title: "Academic Excellence",
    text: "A CBSE curriculum taught in English with equal care for Hindi, built on regular unit tests, two terms and steady, concept-first teaching. Every Class X batch from 2021–22 to 2025–26 passed its CBSE board examination.",
  },
  {
    icon: "Users",
    title: "Individual Attention",
    text: "A close-knit campus of 15 classrooms, where teachers know their students by name and parents are treated as partners in each child's progress.",
  },
  {
    icon: "GraduationCap",
    title: "Experienced Educators",
    text: "Led by Principal Er. Manpreet Kaur (M.Tech, B.Ed), with trained primary and secondary teachers, a special educator and a counsellor and wellness teacher on staff.",
  },
  {
    icon: "HeartHandshake",
    title: "Character Development",
    text: "Moral education is part of the curriculum at every level, and a house system built on faith, blessing, belief and commitment shapes everyday conduct.",
  },
  {
    icon: "Flag",
    title: "Discipline & Leadership",
    text: "Founded by a retired senior police officer, the school prepares students with the discipline and confidence the National Defence Academy and other leadership paths demand.",
  },
  {
    icon: "Sparkles",
    title: "Holistic Education",
    text: "Assemblies, band, choir, dance, music, cricket, athletics and house events give every child a stage beyond the classroom.",
  },
  {
    icon: "ShieldCheck",
    title: "Student-Focused Environment",
    text: "A safe, well-kept campus that received the Swachh Vidyalaya Puraskar 2021–22 for cleanliness, with special care for children in the early years.",
  },
] as const;

export const mission = {
  heading: "Driven by purpose, inspired by possibility",
  mission:
    "To provide high-quality, English-medium education that prepares students for the most demanding paths, including the National Defence Academy, Khadakwasla, and to bring public-school education within reach of families in the remote and border areas of the country.",
  vision:
    "To empower students in a tech-enabled environment that encourages sharing, caring and mutual respect.",
};

export const legacy = [
  {
    year: "2017",
    title: "A school is founded in Ramgarh",
    text: "On 4 April 2017, S. Bhupinder Singh, a former Senior Superintendent of Police, founded The Pathseekers International School in Ramgarh, District Samba.",
  },
  {
    year: "2020",
    title: "CBSE affiliation",
    text: `The school was affiliated to the Central Board of Secondary Education (Affiliation No. ${school.affiliation.affiliationNumber}).`,
  },
  {
    year: "2022",
    title: "Swachh Vidyalaya Puraskar",
    text: "Recognised with the Swachh Vidyalaya Puraskar 2021–22 at the State/UT level for a clean, healthy school environment.",
  },
  {
    year: "Today",
    title: "Five years of 100% Class X results",
    text: "Every student registered for the CBSE Class X examination from 2021–22 to 2025–26 has passed, as recorded in the school's public disclosure.",
  },
] as const;

export const academicStages = [
  {
    name: "Early Years",
    classes: "Pre-Nursery · Nursery · LKG · UKG",
    text: "Learning through play, stories, music and the outdoors, with special care for young children. Talent shows, theme days and water play help little ones grow in confidence.",
    image: waterPlay,
    alt: "Pre-primary children enjoying water play on the TPIS lawn",
  },
  {
    name: "Primary",
    classes: "Classes 1 – 5",
    text: "Strong foundations in English, Hindi and Mathematics, with environmental education, computer education, general knowledge and moral education woven through the week.",
    image: smartClass,
    alt: "Teacher explaining the structure of the human heart on a smart board",
  },
  {
    name: "Middle & Secondary",
    classes: "Classes 6 – 10",
    text: "English, Hindi, Mathematics, Science and Social Science taught to the CBSE syllabus, with unit tests through the year and terminal examinations at the end of each of the two terms.",
    image: computerLab,
    alt: "Students working on computers in the TPIS computer lab",
  },
] as const;

export const curriculumHighlights = [
  "CBSE curriculum, English medium with equal emphasis on Hindi",
  "Moral, computer and environmental education and general knowledge at every level",
  "Two terms a year, each ending with a terminal examination",
  "Unit and class tests throughout the year to track progress",
  "Smart-class teaching and a dedicated computer lab",
] as const;

export const facilities = [
  {
    icon: "Presentation",
    title: "Smart Classrooms",
    text: "Interactive smart-board lessons that bring subjects such as science to life.",
    image: smartClass,
    alt: "Smart-board science lesson in a TPIS classroom",
  },
  {
    icon: "Laptop",
    title: "Computer Lab",
    text: "Hands-on computer education with internet access, part of the school's four laboratories.",
    image: computerLab,
    alt: "Students at desktop computers in the computer lab",
  },
  {
    icon: "Trees",
    title: "Playground & Sports Field",
    text: "A large green field with a cricket pitch and space for athletics, drills and house events.",
    image: sportsGround,
    alt: "TPIS sports field with the school building in the background",
  },
  {
    icon: "Building2",
    title: "Spacious Campus",
    text: `A ${school.campus.areaSqM.toLocaleString("en-IN")} sq m campus in Ramgarh with ${school.campus.classrooms} classrooms set around open courtyards.`,
    image: courtyard,
    alt: "Arched corridors around the TPIS central courtyard",
  },
  {
    icon: "Baby",
    title: "Early Years Spaces",
    text: "Lawns and play equipment where the youngest learners play safely.",
    image: schoolBuilding,
    alt: "Landscaped garden with children's play equipment at TPIS",
  },
  {
    icon: "Handshake",
    title: "Welcoming Reception",
    text: "A friendly front office where parents can meet the admission team.",
    image: reception,
    alt: "TPIS reception and visitors' lounge",
  },
] as const;

export const activities = [
  { icon: "Trophy", title: "Cricket", image: cricketBatting, alt: "Student batting on the school cricket pitch" },
  { icon: "Dumbbell", title: "Athletics & Drills", image: athletics, alt: "Student training on the TPIS sports field" },
  { icon: "Music", title: "Music & Choir", image: choir, alt: "Students singing in the school choir" },
  { icon: "Mic", title: "School Band", image: schoolBand, alt: "Students playing drums in the school band" },
  { icon: "Palette", title: "Dance & Cultural Events", image: dancePerformance, alt: "Students performing a patriotic dance" },
  { icon: "Users", title: "House Events", image: houseTeams, alt: "Students in red, green and yellow house T-shirts" },
] as const;

export const houses = [
  {
    name: "Faith House",
    colour: "Yellow",
    swatch: "#F2C230",
    ink: "#5A4300",
    value: "Strength through trust, unity, courage and shared hope.",
    image: faithHouse,
  },
  {
    name: "Blessing House",
    colour: "Green",
    swatch: "#1F7A3F",
    ink: "#FFFFFF",
    value: "Kindness, gratitude, joy and positivity in every action.",
    image: blessingHouse,
  },
  {
    name: "Belief House",
    colour: "Blue",
    swatch: "#2E2A6B",
    ink: "#FFFFFF",
    value: "Confidence, dreams and purpose in every young mind.",
    image: beliefHouse,
  },
  {
    name: "Commitment House",
    colour: "Red",
    swatch: "#D7262E",
    ink: "#FFFFFF",
    value: "Discipline, focus, teamwork and shared excellence.",
    image: commitmentHouse,
  },
] as const;

export const principalMessage = {
  name: school.leadership.principal.name,
  title: school.leadership.principal.title,
  qualifications: school.leadership.principal.qualifications,
  image: principalPhoto,
  pullQuote: "When parents and school work together well, everyone wins.",
  summary:
    "Our principal believes that a child's education is a partnership between home and school. Open communication with families, high expectations and genuine care for each child guide everything we do.",
  closing: "Our goal for our children is to create well-rounded, good human beings.",
};

export type GalleryCategory = "Campus" | "Academics" | "Cultural" | "Sports" | "Early Years";

export type GalleryItem = {
  src: StaticImageData;
  alt: string;
  caption: string;
  category: GalleryCategory;
};

export const gallery: GalleryItem[] = [
  { src: mainBuilding, alt: "TPIS main building and sports field in Ramgarh", caption: "Our campus in Ramgarh", category: "Campus" },
  { src: morningAssembly, alt: "Students in house colours assembled on the school lawn", caption: "Morning assembly", category: "Cultural" },
  { src: smartClass, alt: "Smart-board lesson on the human heart", caption: "Smart-class science lesson", category: "Academics" },
  { src: miniMarvels, alt: "Pre-primary children performing at the Mini Marvels Talent Show", caption: "Mini Marvels Talent Show", category: "Early Years" },
  { src: cricketBatting, alt: "Student batting on the cricket pitch", caption: "Cricket on the school pitch", category: "Sports" },
  { src: culturalProgramme, alt: "Students in tricolour turbans at a patriotic programme", caption: "Wings of Freedom programme", category: "Cultural" },
  { src: computerLab, alt: "Students in the computer lab", caption: "Computer lab", category: "Academics" },
  { src: courtyard, alt: "Arched corridors around the central courtyard", caption: "Central courtyard", category: "Campus" },
  { src: greenDay1, alt: "Young learners seated in front of a tree-themed backdrop for Green Day", caption: "Green Day celebrations", category: "Early Years" },
  { src: schoolBand, alt: "Students playing the bass drum in the school band", caption: "School band", category: "Cultural" },
  { src: athletics, alt: "Student running on the sports field", caption: "Athletics practice", category: "Sports" },
  { src: choirBlue, alt: "Students in blue house uniforms singing on stage", caption: "Choir performance", category: "Cultural" },
  { src: waterPlay, alt: "Pre-primary children enjoying water play", caption: "Water play for little ones", category: "Early Years" },
  { src: houseTeams, alt: "Students in red, green and yellow house T-shirts", caption: "House spirit", category: "Sports" },
  { src: musicClass, alt: "Teacher playing the harmonium with students", caption: "Music with the harmonium", category: "Cultural" },
  { src: schoolBuilding, alt: "School building and garden with play equipment", caption: "Gardens and play area", category: "Campus" },
  { src: studentsSinging, alt: "Primary students singing together", caption: "Singing together", category: "Cultural" },
  { src: talentSoldier, alt: "Young student dressed as a soldier speaking at a talent show", caption: "Little speakers, big dreams", category: "Early Years" },
  { src: cricket, alt: "Students playing cricket on the school field", caption: "Cricket practice", category: "Sports" },
  { src: dancePerformance, alt: "Students performing a patriotic dance", caption: "Patriotic dance", category: "Cultural" },
  { src: plantation, alt: "Students planting saplings with a teacher", caption: "Plantation drive", category: "Early Years" },
  { src: greenHouse, alt: "Students of the green house at assembly", caption: "Assembly on the lawn", category: "Sports" },
  { src: houseDrill, alt: "Students in house colours exercising together", caption: "House drill", category: "Sports" },
  { src: studentsClose, alt: "Students standing in line at assembly", caption: "Ready for the day", category: "Cultural" },
  { src: talentDoctor, alt: "Young student dressed as a doctor speaking at a talent show", caption: "Dress-up talent show", category: "Early Years" },
  { src: greenDay2, alt: "Young learners on Green Day", caption: "Green Day", category: "Early Years" },
  { src: splash, alt: "Children splashing in a paddling pool", caption: "Summer fun", category: "Early Years" },
  { src: facultyDay, alt: "TPIS teachers in tricolour turbans at a school programme", caption: "Our teachers", category: "Cultural" },
  { src: heritageDay, alt: "TPIS staff on Heritage Hustle Day", caption: "Heritage Hustle Day", category: "Cultural" },
  { src: awardCeremony, alt: "School representative receiving an award certificate", caption: "Recognition for the school", category: "Campus" },
];

export const admissionSteps = [
  {
    title: "Submit an admission enquiry",
    text: "Fill in the short online form with your child's name, class and your mobile number. It takes about two minutes.",
  },
  {
    title: "Hear from the admission office",
    text: "The school's admission team calls you to answer questions and share the fee structure, seat availability and the steps for your child's class.",
  },
  {
    title: "Visit the school & collect the form",
    text: "Visit the campus in Ramgarh, meet the team and collect the prospectus and admission form from the school office.",
  },
  {
    title: "Written test & interaction",
    text: "A simple written test in English, Hindi and Mathematics, followed by a friendly interaction with the child, as applicable to the class.",
  },
  {
    title: "Documents & admission confirmation",
    text: "Submit the required documents for verification. Admission is confirmed by the school, where the final decision rests with the Principal.",
  },
] as const;

export const documents = {
  earlyYears: {
    title: "Pre-Nursery to UKG",
    items: [
      "Birth certificate of the child",
      "Aadhaar card of the child",
      "PEN (Permanent Education Number)",
      "Four passport-size photographs of the child",
      "Two family passport-size photographs",
      "Aadhaar cards of father and mother",
      "Qualification certificates of parents",
      "Medical certificate showing blood group",
      "Category certificate of the child, if any",
    ],
  },
  classOneOnwards: {
    title: "Class 1 onwards",
    items: [
      "Birth certificate of the child",
      "Aadhaar card of the child",
      "PEN (Permanent Education Number)",
      "Four passport-size photographs of the child",
      "Two family passport-size photographs",
      "Aadhaar cards of father and mother",
      "Qualification certificates of parents",
      "Transfer certificate from the last school attended",
      "Previous report card",
      "Medical certificate showing blood group",
      "Category certificate of the child, if any",
    ],
  },
  note: "Details given in the admission form are forwarded to the education authorities, so please fill it carefully. The admission office will confirm the final list for your child's class.",
} as const;

export const faqs = [
  {
    q: `Which classes can I enquire about for ${admissionSession.label}?`,
    a: `This portal accepts admission enquiries for ${enquiryClassRange} for the academic session ${admissionSession.label}. For other classes, please call the admission office.`,
  },
  {
    q: "Is The Pathseekers International School affiliated to CBSE?",
    a: `Yes. The school is affiliated to the Central Board of Secondary Education (CBSE), Affiliation No. ${school.affiliation.affiliationNumber}, School Code ${school.affiliation.schoolCode}. Details are published in the school's mandatory public disclosure.`,
  },
  {
    q: "What is the medium of instruction?",
    a: "English is the medium of instruction, with equal emphasis on Hindi.",
  },
  {
    q: "Is there an admission test?",
    a: "As described on the school's website, admission involves a simple written test in English, Hindi and Mathematics, followed by a friendly interaction with the child. The admission office will tell you what applies to your child's class.",
  },
  {
    q: "What is the minimum age for admission?",
    a: "As published by the school: Nursery 3 years, UKG 5 years, Class 1 6 years, and one more year for each class after that up to Class 9 (14 years). The admission office will confirm the exact age reference date.",
  },
  {
    q: "What documents will I need?",
    a: "Typically the child's birth certificate, Aadhaar card, PEN, photographs, parents' Aadhaar and qualification certificates, a medical certificate with blood group and, from Class 1 onwards, the transfer certificate and previous report card. See the full list above.",
  },
  {
    q: "How do I find out about fees?",
    a: "The admission office shares the fee structure for your child's class when they contact you after your enquiry. The school also publishes its fee structure in its CBSE public disclosure.",
  },
  {
    q: "Is school transport available?",
    a: "Please ask the admission office about transport routes and availability for your area when they call you.",
  },
  {
    q: "Does submitting an enquiry confirm admission?",
    a: "No. The enquiry helps the school contact you. Admission is confirmed only after the admission process, document verification and seat availability, as per school policy.",
  },
  {
    q: "Can I visit the campus?",
    a: `Yes, parents are welcome. Submit an enquiry or call ${school.contact.phoneDisplay} and the admission office will help you plan a visit to the Ramgarh campus.`,
  },
] as const;
