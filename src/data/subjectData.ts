import { SubjectInfo, ChapterNote, Question } from '../types';

export const WBBSE_SUBJECTS: SubjectInfo[] = [
  {
    id: 'math',
    nameBn: 'গণিত',
    nameEn: 'Mathematics',
    iconName: 'Calculator',
    color: 'blue',
    borderColor: 'border-blue-500',
    bgLight: 'bg-blue-50',
    description: 'বীজগণিত, পার্টিগণিত, জ্যামিতি, পরিমিতি, ত্রিকোণমিতি ও রাশিবিজ্ঞান',
    chaptersCount: 26,
    chapters: [
      'একচল বিশিষ্ট দ্বিঘাত সমীকরণ',
      'সরল সুদকষা',
      'বৃত্ত সম্পর্কিত উপপাদ্য',
      'আয়তঘন',
      'অনুপাত ও সমানুপাত',
      'চক্রবৃদ্ধি সুদ ও সমাহার বৃদ্ধি বা হ্রাস',
      'গোলক',
      'দ্বিঘাত করণী',
      'বৃত্তস্থ চতুর্ভুজ সংক্রান্ত উপপাদ্য',
      'লম্ব বৃত্তাকার চোং',
      'ত্রিকোণমিতি: কোণ পরিমাপের ধারণা',
      'পিথাগোরাসের উপপাদ্য',
      'লম্ব বৃত্তাকার শঙ্কু',
      'রাশিবিজ্ঞান: গড়, মধ্যমা, ওগাইভ, প্রচুরক'
    ]
  },
  {
    id: 'physical_science',
    nameBn: 'ভৌত বিজ্ঞান',
    nameEn: 'Physical Science',
    iconName: 'Atom',
    color: 'green',
    borderColor: 'border-green-500',
    bgLight: 'bg-green-50',
    description: 'পদার্থবিদ্যা ও রসায়ন: গ্যাসের আচরণ, আলো, চলতড়িৎ, রাসায়নিক গণনা',
    chaptersCount: 8,
    chapters: [
      'পরিবেশের জন্য ভাবনা',
      'গ্যাসের আচরণ (Boyle & Charles Law)',
      'রাসায়নিক গণনা',
      'তাপের ঘটনা সমূহ',
      'আলো (প্রতিসরণ ও লেন্স)',
      'চলতড়িৎ (Ohm\'s Law & Electricity)',
      'পর্যায় সারণী ও মৌলদের ধর্মের পর্যায়বৃত্ততা',
      'তড়িৎ বিশ্লেষণ ও রাসায়নিক বিক্রিয়া'
    ]
  },
  {
    id: 'life_science',
    nameBn: 'জীবন বিজ্ঞান',
    nameEn: 'Life Science',
    iconName: 'Dna',
    color: 'purple',
    borderColor: 'border-purple-500',
    bgLight: 'bg-purple-50',
    description: 'জীবজগতে নিয়ন্ত্রণ ও সমন্বয়, কোষ বিভাজন, বংশগতি ও অভিযোজন',
    chaptersCount: 5,
    chapters: [
      'জীবজগতে নিয়ন্ত্রণ ও সমন্বয় (হরমোন ও স্নায়ুতন্ত্র)',
      'জীবনের ধারাবাহিকতা (কোষ বিভাজন ও জনন)',
      'বংশগতি এবং কয়েকটি সাধারণ জিনগত রোগ',
      'অভিব্যক্তি ও অভিযোজন',
      'পরিবেশ, তার সম্পদ এবং তাদের সংরক্ষণ'
    ]
  },
  {
    id: 'history',
    nameBn: 'ইতিহাস',
    nameEn: 'History',
    iconName: 'Landmark',
    color: 'amber',
    borderColor: 'border-yellow-500',
    bgLight: 'bg-yellow-50',
    description: 'সংস্কার, মহাবিদ্রোহ, প্রতিরোধ, জাতীয়তাবাদী আন্দোলন ও উত্তর-উপনিবেশকাল',
    chaptersCount: 8,
    chapters: [
      'ইতিহাসের ধারণা',
      'সংস্কার: বৈশিষ্ট্য ও মূল্যায়ন',
      'প্রতিরোধ ও বিদ্রোহ: বৈশিষ্ট্য ও বিশ্লেষণ',
      'সংঘবদ্ধতার গোড়ার কথা (১৮৫৭-এর মহাবিদ্রোহ)',
      'বিকল্প চিন্তা ও উদ্যোগ (১৯ শতকের মধ্যভাগ থেকে ২০ শতক)',
      '২০ শতকের ভারতে কৃষক, শ্রমিক ও বামপন্থী আন্দোলন',
      '২০ শতকের ভারতে নারী, ছাত্র ও প্রান্তিক জনগোষ্ঠীর আন্দোলন',
      'উত্তর-উপনিবেশিক ভারত: ২০ শতকের দ্বিতীয় পর্ব'
    ]
  },
  {
    id: 'geography',
    nameBn: 'ভূগোল',
    nameEn: 'Geography',
    iconName: 'Globe',
    color: 'red',
    borderColor: 'border-red-500',
    bgLight: 'bg-red-50',
    description: 'বহির্জাত প্রক্রিয়া, বায়ুমণ্ডল, বারিমণ্ডল, বর্জ্য ব্যবস্থাপনা, ভারত ও ম্যাপ পয়েন্টিং',
    chaptersCount: 6,
    chapters: [
      'বহির্জাত প্রক্রিয়া ও তাদের দ্বারা সৃষ্ট ভূমিরূপ',
      'বায়ুমণ্ডল (Atmosphere)',
      'বারিমণ্ডল (Hydrosphere & Tides)',
      'বর্জ্য ব্যবস্থাপনা (Waste Management)',
      'ভারত: প্রাকৃতিক ও অর্থনৈতিক পরিবেশ',
      'উপগ্রহ চিত্র ও ভূবৈচিত্র্যসূচক মানচিত্র'
    ]
  },
  {
    id: 'bengali',
    nameBn: 'বাংলা',
    nameEn: 'Bengali Literature & Grammar',
    iconName: 'BookOpen',
    color: 'indigo',
    borderColor: 'border-indigo-500',
    bgLight: 'bg-indigo-50',
    description: 'ব্যাকরণ (কারক, সমাস, বাক্য), ক্যালিগ্রাফি, সাহিত্য ও কোনি',
    chaptersCount: 10,
    chapters: [
      'জ্ঞানচক্ষু (গল্প)',
      'অসুখী একজন (কবিতা)',
      'হারিয়ে যাওয়া কালি কলম (প্রবন্ধ)',
      'বহুরূপী (গল্প)',
      'আফ্রিকা (কবিতা)',
      'প্রলয়োল্লাস (কবিতা)',
      'কারক ও অকারক সম্পর্ক (ব্যাকরণ)',
      'সমাস (ব্যাকরণ)',
      'কোনি (সহায়ক পাঠ - মতি নন্দী)',
      'রচিত রচনা ও বঙ্গানুবাদ'
    ]
  },
  {
    id: 'english',
    nameBn: 'ইংরেজি',
    nameEn: 'English Grammar & Writing',
    iconName: 'Languages',
    color: 'pink',
    borderColor: 'border-pink-500',
    bgLight: 'bg-pink-50',
    description: 'Text, Comprehension, Voice Change, Narration, Writing Skills & Grammar',
    chaptersCount: 8,
    chapters: [
      'Father\'s Help (Story - R.K. Narayan)',
      'Fable (Poem - Ralph Waldo Emerson)',
      'The Passing Away of Bapu (Nayantara Sehgal)',
      'My Own True Family (Ted Hughes)',
      'Our Runaway Kite (Lucy Maud Montgomery)',
      'Grammar: Voice, Narration, Clauses & Tenses',
      'Vocabulary & Unseen Passage Practice',
      'Writing Skill: Process, Notice, Report & Letter'
    ]
  }
];

export const SAMPLE_NOTES: ChapterNote[] = [
  {
    id: 'note-p1',
    subjectId: 'physical_science',
    chapter: 'গ্যাসের আচরণ (Boyle & Charles Law)',
    title: 'বয়লের সূত্র ও চার্লসের সূত্রের গাণিতিক রূপ',
    summary: 'গ্যাসের চাপ (P), আয়তন (V) এবং পরম তাপমাত্রা (T) এর মধ্যকার সম্পর্ক যা মাধমিকে প্রতি বছর গুরুত্বপূর্ণ।',
    formulasOrKeyPoints: [
      'বয়লের সূত্র: নির্দিষ্ট উষ্ঞতায় নির্দিষ্ট ভরের গ্যাসের আয়তন তার চাপের সাথে ব্যস্তানুপাতে পরিবর্তিত হয় (V ∝ 1/P যখন T ও m স্থির)।',
      'চার্লসের সূত্র: স্থির চাপে নির্দিষ্ট ভরের গ্যাসের আয়তন তার পরম উষ্ঞতার সামানুপাতিক (V ∝ T যখন P ও m স্থির)।',
      'গ্যাসের সমন্বয় সূত্র: PV / T = K (স্থির) বা (P₁V₁)/T₁ = (P₂V₂)/T₂',
      'আদর্শ গ্যাস সমীকরণ: PV = nRT (যেখানে R হলো সার্বজনীন গ্যাস ধ্রুবক, R = 8.31 J mol⁻¹ K⁻¹)।'
    ],
    sampleQuestions: [
      {
        q: 'নির্দিষ্ট ভরের কোনো গ্যাসের চাপ দ্বিগুণ এবং পরম তাপমাত্রা তিনগুণ করলে আয়তন কত গুণ হবে?',
        a: 'P₂ = 2P₁, T₂ = 3T₁। সমন্বয় সূত্র (P₁V₁)/T₁ = (P₂V₂)/T₂ অনুসারে, V₂ = (P₁V₁T₂)/(T₁P₂) = (1 × 3 / 2) V₁ = 1.5 V₁। অর্থাৎ আয়তন ১.৫ গুণ হবে।',
        marks: 2
      }
    ]
  },
  {
    id: 'note-m1',
    subjectId: 'math',
    chapter: 'পিথাগোরাসের উপপাদ্য',
    title: 'পিথাগোরাসের উপপাদ্য ও তার বিপরীত উপপাদ্য',
    summary: 'যেকোনো সমকোণী ত্রিভুজের অতিভুজের ওপর অঙ্কিত বর্গক্ষেত্রের ক্ষেত্রফল অপর দুই বাহুর ওপর অঙ্কিত বর্গক্ষেত্রদ্বয়ের ক্ষেত্রফলের সমষ্টির সমান।',
    formulasOrKeyPoints: [
      'সূত্র: অতিভুজ² = লম্ব² + ভূমি² (c² = a² + b²)',
      'পিথাগোরাস ত্রিপদী (Pythagorean Triples): (3,4,5), (5,12,13), (8,15,17), (7,24,25)',
      'বিপরীত উপপাদ্য: কোনো ত্রিভুজের একটি বাহুর ওপর অঙ্কিত বর্গক্ষেত্রের ক্ষেত্রফল অপর দুই বাহুর ওপর অঙ্কিত বর্গক্ষেত্রদ্বয়ের ক্ষেত্রফলের সমষ্টির সমান হলে, প্রথম বাহুর বিপরীত কোণটি সমকোণ হবে।'
    ],
    sampleQuestions: [
      {
        q: 'একটি সমকোণী ত্রিভুজের লম্ব 6 সেমি এবং ভূমি 8 সেমি হলে অতিভুজের দৈর্ঘ্য কত?',
        a: 'অতিভুজ² = 6² + 8² = 36 + 64 = 100। সুতরাং অতিভুজ = √100 = 10 সেমি।',
        marks: 2
      }
    ]
  },
  {
    id: 'note-b1',
    subjectId: 'bengali',
    chapter: 'সমাস (ব্যাকরণ)',
    title: 'সমাসের সহজ শ্রেণিবিভাগ ও চেনার উপায়',
    summary: 'পরস্পর অর্থসংগতিবিশিষ্ট দুই বা ততধিক পদ মিলে এক পদে পরিণত হওয়াকে সমাস বলে।',
    formulasOrKeyPoints: [
      'দ্বন্দ্ব সমাস: উভয় পদের অর্থ প্রধান (যেমন: বাবা ও মা = বাবা-মা)।',
      'তৎপুরুষ সমাস: পরপদের অর্থ প্রধান, পূর্বপদের বিভক্তি লোপ পায় (যেমন: রথকে দেখা = রথদেখা)।',
      'কর্মধারয় সমাস: বিশেষ্য ও বিশেষণের সমাস, পরপদের অর্থ প্রধান (যেমন: নীল যে পদ্ম = নীলপদ্ম)।',
      'বহুব্রীহি সমাস: অন্য কোনো পদের অর্থ প্রাধান্য পায় (যেমন: দশ আনন যার = দশানন/রাবণ)।'
    ],
    sampleQuestions: [
      {
        q: '"জ্ঞানচক্ষু" পদের ব্যাসবাক্যসহ সমাস নির্ণয় করো।',
        a: 'জ্ঞান রূপ চক্ষু = জ্ঞানচক্ষু (রূপক কর্মধারয় সমাস)।',
        marks: 2
      }
    ]
  }
];

export const PRESET_QUIZZES: Record<string, Question[]> = {
  physical_science: [
    {
      id: 1,
      type: 'mcq',
      question: 'গ্যাসের পরম তাপমাত্রা দ্বিগুণ এবং চাপ অর্ধেক করা হলে আয়তন কত গুণ হবে?',
      options: ['দ্বিগুণ (2 times)', 'চারগুণ (4 times)', 'এক- চতুর্থাংশ', 'পরিবর্তিত হবে না'],
      correctAnswer: 'চারগুণ (4 times)',
      marks: 1,
      explanation: '(P₁V₁)/T₁ = (P₂V₂)/T₂ অনুসারে V₂ = (P₁/P₂) × (T₂/T₁) × V₁ = 2 × 2 × V₁ = 4V₁।'
    },
    {
      id: 2,
      type: 'mcq',
      question: 'কোন রশ্মির বায়ুতে বেগ সবচেয়ে বেশি?',
      options: ['লাল আলো', 'বেগুনি আলো', 'সব আলোর বেগ সমান (3 × 10⁸ m/s)', 'এক্স রশ্মি'],
      correctAnswer: 'সব আলোর বেগ সমান (3 × 10⁸ m/s)',
      marks: 1,
      explanation: 'শূন্যস্থান বা বায়ুতে সকল তড়িৎচুম্বকীয় তরঙ্গ ও দৃশ্যমান আলোর বেগ সমান c = 3 × 10⁸ m/s।'
    },
    {
      id: 3,
      type: 'short',
      question: 'ওহমের সূত্রটি (Ohm\'s Law) বিবৃত করো এবং এর গাণিতিক রূপটি লেখো।',
      correctAnswer: 'উষ্ঞতা ও অন্যান্য ভৌত অবস্থা অপরিবর্তিত থাকলে কোনো পরিবাহীর মধ্য দিয়ে প্রবাহমাত্রা (I) পরিবাহীর দুই প্রান্তের বিভব পার্থক্যের (V) সমানুপাতিক। গাণিতিক রূপ: V = IR।',
      marks: 2,
      explanation: 'বিভবে পার্থক্য V এবং রোধ R হলে প্রবাহ I = V / R।'
    }
  ],
  math: [
    {
      id: 1,
      type: 'mcq',
      question: 'ax² + bx + c = 0 (a ≠ 0) সমীকরণের বীজদ্বয় সমান হওয়ার শর্ত কী?',
      options: ['b² - 4ac > 0', 'b² - 4ac = 0', 'b² - 4ac < 0', 'b + c = a'],
      correctAnswer: 'b² - 4ac = 0',
      marks: 1,
      explanation: 'দ্বিঘাত সমীকরণের নিরুপক D = b² - 4ac = 0 হলে বীজদ্বয় বাস্তব ও সমান হয়।'
    },
    {
      id: 2,
      type: 'mcq',
      question: 'বার্ষিক 5% সরল সুদে কত বছরে কোনো আসলের সুদ আসলের 2/5 অংশ হবে?',
      options: ['4 বছর', '6 বছর', '8 বছর', '10 বছর'],
      correctAnswer: '8 বছর',
      marks: 1,
      explanation: 'I = P × 2/5। I = (P × R × T)/100 => 2/5 P = (P × 5 × T)/100 => T = 8 বছর।'
    },
    {
      id: 3,
      type: 'short',
      question: 'একটি লম্ব বৃত্তাকার চোঙের ব্যাসার্ধ 7 সেমি এবং উচ্চতা 10 সেমি হলে এর আয়তন কত?',
      correctAnswer: '1540 ঘন সেমি',
      marks: 2,
      explanation: 'আয়তন = πr²h = (22/7) × 7² × 10 = 22 × 7 × 10 = 1540 ঘন সেমি।'
    }
  ],
  life_science: [
    {
      id: 1,
      type: 'mcq',
      question: 'উদ্ভিদের ট্রপিক চলন নিয়ন্ত্রণকারী হরমোন কোনটি?',
      options: ['জিব্বেরেলিন', 'অক্সিন', 'সাইটোকাইনিন', 'ইথিলিন'],
      correctAnswer: 'অক্সিন',
      marks: 1,
      explanation: 'অক্সিন হরমোন উদ্ভিদের আলোকবর্তী ও অভিকর্ষবর্তী ট্রপিক চলন নিয়ন্ত্রণে প্রধান ভূমিকা পালন করে।'
    },
    {
      id: 2,
      type: 'short',
      question: 'কোষ বিভাজনের কোন দশায় ক্রোমোজোমগুলি বিষুব অঞ্চলে (Equatorial plane) অবস্থান করে?',
      correctAnswer: 'মেটাফেজ দশা (Metaphase stage)',
      marks: 1,
      explanation: 'মেটাফেজ দশায় নিরক্ষীয় অঞ্চলে বিষুব তল গঠন করে ক্রোমোজোমগুলি অবস্থান করে।'
    }
  ]
};
