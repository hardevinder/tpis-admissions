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

import schoolBand from "@/public/images/life/school-band.webp";
import choir from "@/public/images/life/choir-performance.webp";
import choirBlue from "@/public/images/life/choir-blue.webp";
import athletics from "@/public/images/life/sports-athletics.webp";
import cricketBatting from "@/public/images/life/sports-cricket-batting.webp";
import morningAssembly from "@/public/images/life/morning-assembly.webp";
import waterPlay from "@/public/images/life/pre-primary-water-play.webp";
import plantation from "@/public/images/life/plantation-drive.webp";
import greenDay1 from "@/public/images/life/green-day-1.webp";

import studentsWelcome from "@/public/images/marketing/students-welcome.webp";
import studentsFriends from "@/public/images/marketing/students-friends.webp";
import studentWriting from "@/public/images/marketing/student-writing.webp";
import classroomFocus from "@/public/images/marketing/classroom-focus.webp";
import stageDance from "@/public/images/marketing/stage-dance.webp";
import earlyYearsSteps from "@/public/images/marketing/early-years-steps.webp";
import campusTourPoster from "@/public/images/marketing/campus-tour-poster.webp";

import principalPhoto from "@/public/images/people/principal.webp";

import faithHouse from "@/public/images/houses/faith.webp";
import blessingHouse from "@/public/images/houses/blessing.webp";
import beliefHouse from "@/public/images/houses/belief.webp";
import commitmentHouse from "@/public/images/houses/commitment.webp";

import { admissionSession, enquiryClassRange, school, type BranchKey } from "./school";

export const images = {
  studentsWelcome,
  studentsFriends,
  earlyYearsSteps,
  campusTourPoster,
  mainBuilding,
  courtyard,
  choir,
};

/** Only photos known to show that branch. Without one, the card shows the school crest. */
export const branchImages: Record<BranchKey, { src: StaticImageData; alt: string } | null> = {
  ramgarh: { src: mainBuilding, alt: "Pathseekers school building and sports field at the Ramgarh branch" },
  vijaypur: null,
};

export const navLinks = [
  { href: "/#branches", label: "Branches" },
  { href: "/#about", label: "About" },
  { href: "/#academics", label: "Academics" },
  { href: "/#admissions", label: "Admissions" },
  { href: "/#campus", label: "Facilities" },
  { href: "/#school-life", label: "School Life" },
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
    text: "Teachers know their students by name, and parents are treated as partners in each child's progress.",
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
    image: studentWriting,
    alt: "Young student in uniform writing in her notebook",
  },
  {
    name: "Middle & Secondary",
    classes: "Classes 6 – 10",
    text: "English, Hindi, Mathematics, Science and Social Science taught to the CBSE syllabus, with unit tests through the year and terminal examinations at the end of each of the two terms.",
    image: classroomFocus,
    alt: "Students concentrating on written work at their classroom desks",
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
    text: `A ${school.campus.areaSqM.toLocaleString("en-IN")} sq m campus at the Ramgarh branch, with ${school.campus.classrooms} classrooms set around open courtyards.`,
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

export type GalleryItem = {
  src: StaticImageData;
  alt: string;
  caption: string;
};

/** A short, curated set: one strong photo per side of school life. */
export const gallery: GalleryItem[] = [
  { src: stageDance, alt: "Young students in red costumes performing a folk dance on stage", caption: "Dance on the school stage" },
  { src: cricketBatting, alt: "Student batting on the cricket pitch", caption: "Cricket on the school pitch" },
  { src: schoolBand, alt: "Students playing the bass drum in the school band", caption: "School band" },
  { src: greenDay1, alt: "Young learners seated in front of a tree-themed backdrop for Green Day", caption: "Green Day celebrations" },
  { src: choirBlue, alt: "Students in blue house uniforms singing on stage", caption: "Choir performance" },
  { src: morningAssembly, alt: "Students in house colours assembled on the school lawn", caption: "Morning assembly" },
  { src: athletics, alt: "Student running on the sports field", caption: "Athletics practice" },
  { src: plantation, alt: "Students planting saplings with a teacher", caption: "Plantation drive" },
];

export const admissionSteps = [
  {
    title: "Submit an admission enquiry",
    text: "Choose a school branch and fill in the short online form with your child's name, class and your mobile number. It takes about two minutes.",
  },
  {
    title: "Hear from the admission office",
    text: "The school's admission team calls you to answer questions and share the fee structure, seat availability and the steps for your child's class.",
  },
  {
    title: "Visit the school & collect the form",
    text: "Visit the campus, meet the team and collect the prospectus and admission form from the school office.",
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
    q: "Where are the school's branches?",
    a: `${school.name} has two branches. ${school.branches.map((b) => `${b.name}: ${b.address}.`).join(" ")} You can choose your preferred branch in the enquiry form.`,
  },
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
    a: `Yes, parents are welcome. Submit an enquiry or call ${school.contact.phoneDisplay} and the admission office will help you plan a visit to the Ramgarh or Vijaypur branch.`,
  },
] as const;
