export type PageRoute = 'home' | 'about';

export const IMAGES = {
  crest:
    'https://lh3.googleusercontent.com/aida/ALJJyrD0I9jRA3nXy6EiijtB1d4i7iB-o2UJwjjRxXSMA7RRIRqzNLwK6uluCl9sKRZlnBSG6jXOlPKCHWb6bgDAjJxO_wBuXCcELbe23DyTW__j8DpjUOjvZBovBWAeSaaYY-hRuujsvM5p6_8uwN_gmBoZxUOoy-EXdDGJpgnJQDKH65_v1c-0KVeL7yfc1SpAjP1rhTNIdIRxWpqTqTfiayUoMSRWX9FkzKsEzmyheiKqpans',
  heroCampus:
    'https://lh3.googleusercontent.com/aida/ALJJyrDNkGCH46uB6qrHcGWssHh9q4XKyckltBFTOpViBM4e1A69SwqhniMdEG93r_lPwwmShjfP9JhFa0Rzv5fZtVbNRJmx-J1VZ0_J043s7BKl1Eyx1yl8jL9Oq321-N0LdwUIu0uS2EaBwmoaar6wA3tVi28R1NWdrbOotpu_b_DqijHJUc3uhuTp2onv0MP1VamQ8QC2NGawMjy8P53nqzHfLxExoQE-G5OAc0lQpe8J6Pj2LGGF',
  signatureYoga:
    'https://lh3.googleusercontent.com/aida/ALJJyrAng8JFjfj2dCkKQ-vYe5N2hEFowy6Cjbv2BKDlAhT1HCZoB_wZUKxRSPimPEeTYyJoWTQqTphof-cpx9d9fkaR-Mr2h26UEh7UgX4_YMo-B8kvGp22pamc2lvF1xGRiy_4t3_VnUpQ65KZ25n5czS0xutC_-MQt7HTNR9A76eevG8r_LC3g8wSbcaSYKYTwFUugLl6APInrRokhhJDePTp13PcV9ONDKeUSr5UDp6VEokgCl70yCn9yw',
  aboutHeroCampus:
    'https://lh3.googleusercontent.com/aida/ALJJyrCtizlZpKWTE8SAxavpA5NwD-W-HMJRhVEJrEAMdAHIBytii2FfkHvnhCxksSTqvfhecUWvUUIp5invwTUlrxBE-6u_QQCDMP_QbY-NFQ8vgai_sAlvLy0jLhr4uOrom7hkf6vKVldWiUBvjfeyrQ_CTL_27V-PjC7YwKyBMHwUcy08e_2WUK23bhe2cTV9bm_qA6Od7Vo1PBjDK2_lG-0PGh1J8IqsG2MujhpWKtnOnaTuHRmShMpTgaLG8A',
  aboutVivekananda:
    'https://lh3.googleusercontent.com/aida/ALJJyrC7nsuNNktz6ma_x2Wri0zX3x9bqKSN-UsrPoMubJxRA5Mq8NAT-J9-VvkjSc4ZxClc4EtMURD5aJD66vpsDFSSIY_fOQH5_6F8gkNSBhD8sgO9UbHKFQtsu0bWQ_oECmulxUHdoCna7cflh51Pp0C97RFjf_655gKmHzwtX6d1yhqz_v7wm7u2k8K6O0VexKixe1AEOCxCc95eC77v5gkTmkcq41h__m1gF9NdRtxxJ7x8jAfb35J35TtRGw',
  aboutHeritage:
    'https://lh3.googleusercontent.com/aida/ALJJyrBZ2hZAsRTBLcrvEUln_iUmvOTQ4FHZQIuKav4Gmpgj06e33ifBKoVviHKoRoyQtPwU62QRVdFWd1ZO8DAponUfqqhwbx_bJb-yfGOh8kTnJPLDqCW7czMcZ4HK-fWmcqDnZugVB53xJ2IWlvLB96JiETzaHgbdoffaJ0museaPz7KQXPWi3n4cI9IsnYwszlkk7zBbSB6u0LsVWZuzSwPhzlvG1D-2-CbQ_FLW2iS27f92V3ZkQEJk',
  aboutPrincipal:
    'https://lh3.googleusercontent.com/aida/ALJJyrCy9bH1yTn5cbJXyHpbyNxI2J96Muyflwvc9g6ZpWHMHVukmyxAQic0rv5H8ei6qWUbo6PBrvvX6f0a6Ubvwmu1OWRk_T1gR_qqx0pKe7aDcI4Tt1jwJlweRtMfqhCQAq8aIOZSHieXuh1DEwXtTX2LtxVPWQHlXpcTtnBW3Bxgh-1jLmlWTRGxJIlmuWhE3P5FPudez84aaantzIU0D__ojRER2n-92ZiUOAJ6WsNpNo9w2jevcmffpek',
} as const;

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  description: string;
}

export const LIFE_AT_VSK_GALLERY: GalleryItem[] = [
  {
    id: 'assembly',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDEtQV2p08zfrDTWcGKjtyzjTVGH-LfllpSNuubOoj2ndMxLV9d2DMIAfZYsUNcnbOFuYZAd4h6gzn9ZqZ2zq3aoSTpHn8OLxioDHtuMsVyZVOLcXQ1AtrL8UKGMfQpJrBHoIlxcIFjkeKYp-ltupyCELcPz7F0cRLBiP8exP9HSgQZUrZOuqwhf-PsdO5dKwh7duqQacPZEeR1gSpfZFsQ-t38imsmqWy-M3j5R7Lha0CUTHcCBfDe',
    alt: 'Morning courtyard assembly at VSK',
    caption: 'Morning Assembly',
    description:
      'Every morning begins under the shaded Kuruda courtyard with prayer, Sanskrit shlokas, and quiet reflection before classes commence.',
  },
  {
    id: 'classroom',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCAva9OjgyeUlGxegLY590XmGlbbLBmk2E3HD629IUHpzCo2Vt60OTO8K3fWK9LEIDTDP3uzP-vQI3paNcHiHcjERTUAiGvW6mpeTYGyXRZFNkgqb6JYTywBgiLX-RpFkPoWch9gQgOq330099geAsdPcParsc1ZuonpRFaLWTKlJxxoyJeC5gFCeNqS_ckRhZL4pFpA5IaeK-Z39w1LFuvMmtxZL24v4UZeEKREahhE1uyxQYZizsePA',
    alt: 'Sunlit primary classroom with teacher and students',
    caption: 'Guided Classrooms',
    description:
      'Small class cohorts allow unhurried dialogue, clear handwriting practice, and personal mentorship from Nursery through Class X.',
  },
  {
    id: 'library',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAjDFliBJIai1GlPzWHgUwnxyzcN60cIMnld0r4b9ymsFB1jCNHv18IEO5YLOr2Ue9e0IJqhgbjOxqOUA4PXfwh0AuiwIbh42I5AJelkaq29Qvh038xJ78w3HlWOeVR1GzKoyAYTAJqtRqttDEEejoXTbvNacfGBebrRnV4hczbwIhpgeaxX3FVU2Fvr9C4ySS9Llvw1gQcQ-0tjsFIqffyzpR5nLc51c79FFaqYDeqNuU1fITXqw',
    alt: 'Students reading quietly in the VSK library',
    caption: 'The Reading Room',
    description:
      'Our curated reading room houses Odia literature, English classics, science encyclopaedias, and biographies of Swami Vivekananda.',
  },
  {
    id: 'science',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAAWJ_J061BTReWkYL2Q_Rj5X4zRAz_yd-mTF1K2huNMvV_l5JNpq5rkIqHNuB3_wAyQ64xasOiYMsJ_NPpSyq2kUaH4XXqypPRFPCil5THVLv_AMGB5wyqo4m6KWEpUEMrmTzrEqp8UU3HOA8kMspNCb4SqkG7lkQzVSX05BgMGjPYo8M3Tvgw5Afq1C_hlMvEKLfW0wYAvBcHsDQGj23NcNZ8rVy0b_kOa8w9UX0jdtmmcfPy',
    alt: 'Secondary students in the science laboratory',
    caption: 'Science Practicum',
    description:
      'Dedicated Physics, Chemistry, and Biology laboratories give Classes VIII–X direct hands-on observation alongside BSE Odisha coursework.',
  },
  {
    id: 'arts',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBVVNlK1hGoXLJThMcXk3x451BIDXCFSad67q4jFtRfHEgU0Kf_2xwYXyQ9wXEnwdjlBxwqhQ72j1kCX1ERcf6Xy8s_np0l7mlu4Se-bMJnIuNmo5rTRxI3BQgyw5sEgrd9wGU4NcUuBRSSPXkkC5K-JM1o2juvhF10rffcEDlSjG9frK5uIwoWGw5pqx-91OwDXVWQ6KuHxB49pkcMQ2B498ptK5BGBjlBDJRMhq5GgLjNzg',
    alt: 'Indian classical music practice with harmonium and tabla',
    caption: 'Music & Fine Arts',
    description:
      'Weekly vocal music, harmonium, tabla, and traditional Odia visual art cultivate stillness and cultural rootedness.',
  },
  {
    id: 'sports',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBrAubN_K_tbk1EaFpCptIK5UJChld1EHzUbSwYazEWvCimFT0vNQVKuh2DJvobYf6ucP2PVBEisGecJSrGq06s0E5YVKEU4s2ayAdnX9dN9Zcxx6-0ZBHM6HPlYW0ChQWBqQ13BNjr6Hf9f0MeN0Es6HYbl-ZY4Jc0NRTQgwcpooR9kE-6MwoRgblsY09BxF7wsDQhgpP85cjikRr1WUevCC9nSqn6nKJRaf4woKzqc4s_8XsZ',
    alt: 'Outdoor athletics on the Kuruda school playground',
    caption: 'Playground & Athletics',
    description:
      'Afternoons open onto our green Kuruda grounds for track events, kho-kho, kabaddi, and disciplined team play.',
  },
  {
    id: 'garden',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrB_hYYXYt-ltPE_czC6TIkeUDe7MoW2nNCIYYQMNmSfiBaLSPgZeaNaXEr_HPpEBtZACdOHhPeJbeUDviPzfgekESZMV_VDU30NfQvaua7Es6TJSBn_vd-IRjMdZyNUtGaFVLxkm3k72D7LFVn6-wcuHYYsn8XlqP5n32CM5HXrADPpzDppDcb0ia5Xlj2vSyht8yWweYczIvrPZK9Zzy1-vYf9NEWa2Bt_obaMTDj_ZLLApoE',
    alt: 'Students caring for the campus herbal garden',
    caption: 'Campus Stewardship',
    description:
      'Through daily seva, learners tend the courtyard neem trees and campus herbal beds, practicing quiet care for their surroundings.',
  },
  {
    id: 'study',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrChzIntaO0sWKCAEMq8T0UFkvbma6xMOeASV9eNnOzysaMmuY9h5y5cbE4yBgPi7M2yeNwTIFVEW_pq1BCArvXEctDlblLSG83BubfKwpeskZeirc73KHTcQTyGTKR8xVPFSIfbSzq8r0UrGOndSBxZwGeYyf7iOl7rMF5m7Gb05e51Xby9DJjhAWp35aiWgWIzPmgnuPcUb9dnU8roeQERfR1F84Sxkky901OvmGn6C6TJX_c',
    alt: 'Notebooks and textbooks on a wooden desk',
    caption: 'Quiet Study',
    description:
      'Structured study hours foster independent note-taking, careful arithmetic, and steady preparation for board examinations.',
  },
];

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      '“My son has grown not only in his Class IX mathematics and science, but in how calmly and respectfully he speaks to elders at home.”',
    author: 'Subhashree Mohanty',
    role: 'Parent, Class IX · Kuruda',
  },
  {
    quote:
      '“The morning yoga and small classroom cohorts gave our daughter confidence without ever feeling pressured. VSK feels like an extended family.”',
    author: 'Bikram Keshari Panda',
    role: 'Parent, Class V · Bahanaga',
  },
  {
    quote:
      '“Everything I value today—discipline, clear writing, and a habit of service—began in the courtyard of Vivekananda Shikya Kendra.”',
    author: 'Dr. Debasish Nayak',
    role: 'Alumnus, Batch of 2009 · Balasore',
  },
];

export interface AcademicDivision {
  id: string;
  title: string;
  classes: string;
  summary: string;
  subjects: string[];
  routeTarget: PageRoute;
  sectionId: string;
}

export const ACADEMICS_DIVISIONS: AcademicDivision[] = [
  {
    id: 'pre-primary',
    title: 'Pre-Primary',
    classes: 'Nursery, LKG & UKG',
    summary:
      'Gentle introduction to rhythm, storytelling, Odia and English phonics, sensory play, and joyful courtyard habits.',
    subjects: ['Nursery', 'Lower Kindergarten (LKG)', 'Upper Kindergarten (UKG)'],
    routeTarget: 'home',
    sectionId: 'academics',
  },
  {
    id: 'primary',
    title: 'Primary (I–V)',
    classes: 'Classes I to V',
    summary:
      'Foundational literacy and numeracy paired with curiosity about the natural world of coastal Odisha.',
    subjects: [
      'Foundational Literacy & Numeracy',
      'Odia, English & Hindi',
      'Environmental Studies',
    ],
    routeTarget: 'home',
    sectionId: 'academics',
  },
  {
    id: 'middle',
    title: 'Middle School (VI–VIII)',
    classes: 'Classes VI to VIII',
    summary:
      'Structured analytical reasoning in mathematics and sciences alongside Sanskrit, history, and computer fundamentals.',
    subjects: [
      'Mathematics & Sciences',
      'History, Civics & Geography',
      'Sanskrit & Computer Studies',
    ],
    routeTarget: 'home',
    sectionId: 'academics',
  },
  {
    id: 'secondary',
    title: 'Secondary (IX–X)',
    classes: 'Classes IX & X · BSE Odisha',
    summary:
      'Rigorous board examination readiness, weekly science laboratory practicums, and attentive faculty mentorship.',
    subjects: [
      'BSE Odisha Board Preparation',
      'Laboratory Practicum',
      'Academic Mentorship',
    ],
    routeTarget: 'home',
    sectionId: 'academics',
  },
  {
    id: 'beyond',
    title: 'Beyond the Classroom',
    classes: 'Co-Curricular & Seva',
    summary:
      'Daily morning pranayama, inter-school science exhibitions, state olympiads, and seasonal field excursions.',
    subjects: [
      'Yoga & Value Education',
      'Science & Literary Clubs',
      'State Olympiads',
      'Educational Field Trips',
    ],
    routeTarget: 'home',
    sectionId: 'signature-program',
  },
];

export interface NewsNotice {
  date: string;
  category: string;
  title: string;
  detail: string;
}

export const NEWS_AND_EVENTS: NewsNotice[] = [
  {
    date: 'Academic Year 2026–27',
    category: 'Admissions',
    title: 'Applications Open for Nursery to Class IX',
    detail:
      'Admission interaction forms are available at the Kuruda school office Monday through Saturday (7:30 AM – 2:00 PM) and via the Enquiry desk below.',
  },
  {
    date: 'January 12 · National Youth Day',
    category: 'Annual Commemoration',
    title: 'Swami Vivekananda Jayanti & Annual Recitation',
    detail:
      'Students from Classes I–X present Sanskrit shlokas, Odia essays, and speeches in the morning courtyard assembly.',
  },
  {
    date: 'Board Honours',
    category: 'Academics',
    title: '98.4% Pass Rate in BSE Odisha Class X HSC',
    detail:
      'Our graduating cohort continued VSK’s record of strong first-division distinctions in Mathematics, General Science, and Odia.',
  },
  {
    date: 'District Athletics',
    category: 'Sports & Yoga',
    title: 'Balasore District Youth Yoga & Kho-Kho Podiums',
    detail:
      'VSK student squads earned top honours at the Bahanaga Block and Balasore district-level youth meets.',
  },
];

export const TIMELINE_MILESTONES = [
  {
    year: '1998',
    title: 'Foundation in Village Kuruda',
    description:
      'Established by local educators and community trustees with Nursery and Primary classes under the shade of courtyard neem trees.',
  },
  {
    year: '2004',
    title: 'Middle School Wing Opened',
    description:
      'Added Classes VI to VIII along with our first dedicated reading room and morning yoga assembly programme.',
  },
  {
    year: '2010',
    title: 'BSE Odisha High School Recognition',
    description:
      'Inaugurated Classes IX and X; our maiden matriculation cohort achieved a 100% pass rate.',
  },
  {
    year: '2017',
    title: 'Science & Computer Laboratories',
    description:
      'Completed the two-storey academic block housing Physics, Chemistry, Biology, and Computer Science labs.',
  },
  {
    year: '2026',
    title: '28 Years of Holistic Education',
    description:
      'Serving over 640 students from Kuruda, Bahanaga, Soro, and neighbouring villages with 32 dedicated teachers.',
  },
];

export const CORE_VALUES = [
  {
    index: '01 · Discipline',
    title: 'Self-mastery over compulsion',
    description:
      'Punctuality, neatness, and attentive listening practiced calmly every morning so students govern themselves with pride.',
  },
  {
    index: '02 · Service',
    title: 'Seva as daily habit',
    description:
      'Caring for the campus garden, assisting younger peers, and participating in community cleanliness and relief drives in Bahanaga.',
  },
  {
    index: '03 · Self-Confidence',
    title: 'Fearless expression',
    description:
      'Guided elocution, morning assembly speaking, and supportive mentorship that help every child find their voice.',
  },
  {
    index: '04 · Curiosity',
    title: 'Asking why, not just what',
    description:
      'Hands-on science observation, library reading hours, and open classroom dialogue that reward genuine questions.',
  },
  {
    index: '05 · Respect',
    title: 'Reverence for all',
    description:
      'Gratitude toward parents, teachers, elders, and the natural environment of Odisha.',
  },
];
