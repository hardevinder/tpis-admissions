/**
 * Central configuration for The Pathseekers International School (TPIS)
 * admissions portal.
 *
 * Every school fact shown on the site comes from this file. Sources:
 *  - [site]   https://thepathseekers.com (About, History, Management,
 *             Principal's Message, Admission, Curriculum, Public Disclosure,
 *             Contact Us) — reviewed December 2026.
 *  - [video]  The school's own campus film (public/videos), end card.
 *  - [portal] The previous version of this admissions portal.
 *
 * Items marked `CONFIRM` are not fully verified and should be checked by
 * school management before launch. See README.md → "Needs confirmation".
 *
 * The admission session is deliberately a fixed value: it is NOT derived
 * from the calendar year. Change it here when the school opens a new session.
 */

export const admissionSession = {
  /** Displayed label, e.g. "2027–28" (en dash). */
  label: "2027–28",
  /** Long form, e.g. for structured data and confirmation messages. */
  longLabel: "2027–2028",
  /** Plain-hyphen variant for URLs, keywords and search snippets. */
  slug: "2027-28",
  /** Whether the portal advertises admissions as open. */
  isOpen: true,
} as const;

export const school = {
  name: "The Pathseekers International School",
  shortName: "TPIS",
  alternateNames: ["TPIS", "The Pathseekers", "Pathseekers School"],
  /** Motto printed on the official school crest. [logo] */
  motto: "Find Your Path, Create Your Future",

  /** [site: History] CONFIRM — the homepage elsewhere says "Since 2008". */
  foundedYear: 2017,
  foundedOn: "4 April 2017",
  founder: "S. Bhupinder Singh (SSP Retd.)",

  board: "CBSE",
  /** [site: Public Disclosure] */
  affiliation: {
    board: "Central Board of Secondary Education (CBSE)",
    affiliationNumber: "730108",
    schoolCode: "23603",
    /** [site: History] */
    affiliatedSince: 2020,
    /** CONFIRM — the affiliation letter was not reviewed. */
    upToClass: null as string | null,
  },

  medium: "English medium, with equal emphasis on Hindi",
  type: "Co-educational",

  /** [site: Management] */
  leadership: {
    chairman: { name: "S. Bhupinder Singh", title: "Founder & Chairman", note: "SSP (Retd.)" },
    principal: {
      name: "Er. Manpreet Kaur",
      title: "Principal",
      qualifications: "M.Tech (Electronics & Communication), B.Ed",
      image: "/images/people/principal.webp",
    },
    director: { name: "Er. Nimrandeep Singh", title: "Director & Counsellor" },
    consultant: { name: "Mr. Raghuvir Singh Panwar", title: "Education Consultant" },
  },

  locationLabel: "Ramgarh & Vijaypur, District Samba, J&K",

  /**
   * The school's two branches. Names and addresses as supplied by the school
   * (December 2026); phones and email from [site: Contact Us].
   *
   * `key` is used in /enquiry?branch=<key> and to recognise the matching ERP
   * branch by name. The numeric branch ids always come from the ERP.
   */
  branches: [
    {
      key: "ramgarh",
      name: "Ramgarh Branch",
      locality: "Ramgarh",
      address: "Ward No. 1, Near HP Petrol Pump, Ramgarh (Samba), Jammu and Kashmir – 181141",
      street: "Ward No. 1, Near HP Petrol Pump",
      postalCode: "181141",
      phone: "+911923234100",
      phoneDisplay: "01923-234100",
      email: null,
    },
    {
      key: "vijaypur",
      name: "Vijaypur Branch",
      locality: "Vijaypur",
      address: "Vijaypur, AIIMS Road, Vijaypur, Jammu and Kashmir",
      street: "AIIMS Road",
      /** CONFIRM — PIN code not supplied. */
      postalCode: null,
      phone: "+918082322456",
      phoneDisplay: "80823 22456",
      email: "pathseekers.vijaypur@gmail.com",
    },
  ],
  region: "Jammu and Kashmir",
  country: "IN",

  contact: {
    /** Primary admissions number: [video: end card] and the site's WhatsApp link. */
    phone: "+919419191319",
    phoneDisplay: "+91 94191 91319",
    whatsapp: "919419191319",
    email: "pathseekers.international@gmail.com",
    /** [portal] CONFIRM — shown on the previous portal, not on the official site. */
    officeHours: "Monday to Saturday, 9:00 AM – 4:00 PM",
  },

  urls: {
    officialWebsite: "https://thepathseekers.com/",
    admissionPortal: "https://tpis-admissions.edubridgeerp.in",
    publicDisclosure: "https://thepathseekers.com/index.php/public-disclosure/",
    admissionPage: "https://thepathseekers.com/index.php/admission/",
    historyPage: "https://thepathseekers.com/index.php/history/",
    principalPage: "https://thepathseekers.com/index.php/principals-message/",
  },

  /** [site: footer / social icons] */
  social: {
    facebook: "https://www.facebook.com/d.pathseekers",
    instagram: "https://www.instagram.com/pathseekers.jk/",
    youtube: "https://www.youtube.com/@thepathseekers6486",
    x: "https://x.com/pathseekers1JK",
  },

  /** [site: Public Disclosure] Ramgarh branch only. */
  campus: {
    areaSqM: 4088.66,
    classrooms: 15,
    labs: 4,
  },

  /** [site: Public Disclosure] CBSE Class X, passed / registered. */
  classXResults: [
    { year: "2021–22", passed: 17, registered: 17 },
    { year: "2022–23", passed: 16, registered: 16 },
    { year: "2023–24", passed: 11, registered: 11 },
    { year: "2024–25", passed: 18, registered: 18 },
    { year: "2025–26", passed: 23, registered: 23 },
  ],
} as const;

/**
 * Classes offered in the enquiry form.
 *
 * `value` is what the EduBridge ERP backend receives in `class_interested`
 * and MUST stay identical to the values used by the previous portal.
 * Only `label` may be changed for display.
 */
export const enquiryClasses = [
  { value: "Pre-Nursery", label: "Pre-Nursery", stage: "Early Years" },
  { value: "Nursery", label: "Nursery", stage: "Early Years" },
  { value: "LKG", label: "LKG", stage: "Early Years" },
  { value: "UKG", label: "UKG", stage: "Early Years" },
  { value: "1st", label: "Class 1", stage: "Primary" },
  { value: "2nd", label: "Class 2", stage: "Primary" },
  { value: "3rd", label: "Class 3", stage: "Primary" },
  { value: "4th", label: "Class 4", stage: "Primary" },
  { value: "5th", label: "Class 5", stage: "Primary" },
  { value: "6th", label: "Class 6", stage: "Middle" },
  { value: "7th", label: "Class 7", stage: "Middle" },
  { value: "8th", label: "Class 8", stage: "Middle" },
  { value: "9th", label: "Class 9", stage: "Secondary" },
] as const;

export const enquiryClassRange = "Pre-Nursery to Class 9";

/**
 * Minimum age for admission, as published on the official Admission page.
 * CONFIRM: the age reference date (e.g. 31 March) and LKG, which the
 * official table does not list.
 */
export const ageCriteria = [
  { level: "Play School", age: "2½ years" },
  { level: "Nursery", age: "3 years" },
  { level: "UKG", age: "5 years" },
  { level: "Class 1", age: "6 years" },
  { level: "Class 2", age: "7 years" },
  { level: "Class 3", age: "8 years" },
  { level: "Class 4", age: "9 years" },
  { level: "Class 5", age: "10 years" },
  { level: "Class 6", age: "11 years" },
  { level: "Class 7", age: "12 years" },
  { level: "Class 8", age: "13 years" },
  { level: "Class 9", age: "14 years" },
] as const;

export type SchoolBranch = (typeof school.branches)[number];
export type BranchKey = SchoolBranch["key"];

/** Feature switches. */
export const features = {
  schoolFilm: true,
  whatsappButton: true,
  mobileActionBar: true,
  showClassXResults: true,
  showOfficeHours: true,
  /** Map loads only after the visitor asks for it (privacy + performance). */
  clickToLoadMap: true,
} as const;
