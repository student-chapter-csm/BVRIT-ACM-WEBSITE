import utkarshPoster from '../Assets/events/utkarsh.webp';
import dhruvaPoster from '../Assets/events/dhruva.webp';
import grivaPoster from '../Assets/events/griva.webp';
import ojasPoster from '../Assets/events/ojas.webp';
import shreyasPoster from '../Assets/events/shreyas.webp';

export type EventStatus = 'live' | 'upcoming' | 'completed';

export interface Speaker {
  name: string;
  /** Role and affiliation. Line breaks render as separate lines. */
  title: string;
  /** Exact title of the talk, as announced. */
  talkTitle?: string;
  /** What the speaker covered, in the chapter's own words. */
  keyPoints?: string[];
}

export interface Photo {
  /**
   * Cloudinary delivery URL. Insert `f_auto,q_auto/` right after `/upload/`
   * so images are compressed and served as WebP or AVIF automatically:
   * .../image/upload/f_auto,q_auto/v1783250765/acm-events/utkarsh/utkarsh-01.jpg
   */
  url: string;
  caption?: string;
}

export interface Winner {
  position: string;
  team: string;
  prize?: string;
}

export interface ChapterEvent {
  id: string;
  title: string;
  /** Sub-title shown under the name, e.g. "The Opening Roar". */
  tagline?: string;
  /** Which series the event belongs to, e.g. "UDGOSH 2026 — Day 1". */
  series?: string;
  status: EventStatus;
  /** Display date, e.g. "20 July 2026". */
  date: string;
  /** ISO date used only for sorting. Never rendered. */
  isoDate: string;
  time?: string;
  venue: string;
  organizer: string;
  /** Partner body, e.g. the ACM Eminent Speaker Program. */
  collaboration?: string;
  attendance?: number;
  /** One-line summary shown on the card. */
  description: string;
  /** Full write-up shown in the detail view. */
  longDescription?: string;
  /** The moments worth calling out. Shown as a short scannable list. */
  highlights?: string[];
  poster: string;
  speakers?: Speaker[];
  winners?: Winner[];
  outcomes?: string[];
  /** Event photographs. Empty array hides the section. */
  photos?: Photo[];
  galleryLink?: string;
  registrationLink?: string;
  registrationDeadline?: string;
}


const CDN = 'https://res.cloudinary.com/dvx9uesjl/image/upload/f_auto,q_auto';

/**
 * Build a Cloudinary photo entry.
 * `path` is the version plus filename exactly as shown in the Media Library,
 * e.g. 'v1788177397/Dhruva-1_zqledd.jpg'. The f_auto,q_auto prefix makes
 * Cloudinary compress and serve WebP or AVIF automatically.
 */
const photo = (path: string, caption = ''): Photo => ({ url: `${CDN}/${path}`, caption });

/**
 * Every event the chapter has run or has scheduled.
 *
 * Adding photos: upload to Cloudinary, then fill the `photos` array:
 *
 *   photos: [
 *     { url: 'https://res.cloudinary.com/dvx9uesjl/image/upload/f_auto,q_auto/v.../acm-events/utkarsh/utkarsh-01.jpg',
 *       caption: 'Dr. Sanjay Dubey delivering the inaugural address' },
 *   ],
 *
 * Adding a new event: add an entry with status 'upcoming' and a
 * registrationLink. Once it has run, switch status to 'completed', drop the
 * registration link, and fill in attendance, highlights, outcomes and photos.
 * The page splits the list by status on its own.
 */
export const events: ChapterEvent[] = [
  {
    id: 'inaugural',
    title: 'Inaugural Ceremony',
    tagline: 'Launch of the BVRIT ACM Student Chapter',
    status: 'completed',
    date: '08 April 2026',
    isoDate: '2026-04-08',
    time: '1:30 PM – 3:00 PM',
    venue: 'ELN Block, Ground Floor Seminar Hall, BVRIT',
    organizer: 'ACM Student Chapter, BVRIT',
    description:
      'The official launch of the BVRIT ACM Student Chapter, attended by ACM office bearers and industry guests.',
    longDescription:
      'The Inaugural Ceremony formally launched the BVRIT ACM Student Chapter. The programme opened with a traditional lamp lighting ceremony and a devotional Ganesh song sung by Sruthi, and was anchored by Shritha and Monish. Dr. G. Uday Kiran traced the chapter from its planning in 2024 to its launch in 2026, and Jagan Sir, Dean of IQAC, spoke on the value of hackathons and technical events. The chief guests then addressed the gathering, the official chapter logo was unveiled, and the office bearers were introduced with their roles. Mementos were presented to the guests and Monish delivered the vote of thanks.',
    highlights: [
      'Lamp lighting ceremony and Ganesh Vandana opened the programme.',
      'The official ACM Student Chapter logo was unveiled.',
      'Office bearers were introduced and formally given charge of the chapter.',
      'Mementos were presented to Mr. Vikram Kuna and Dr. Muniraju Naidu Vadlamudi.',
    ],
    poster: '/inauguration_event.jpeg',
    speakers: [
      {
        name: 'Dr. Muniraju Naidu Vadlamudi',
        title:
          'Chairperson, ACM Hyderabad Deccan Professional Chapter\nAssociate Professor, KLH, Bachupally',
        keyPoints: [
          'Shared his own professional journey with ACM and what the association has meant to his career.',
          'Invited the office bearers on stage, stressing that students themselves would lead the chapter.',
          'Outlined the recognition and awards ACM offers to both chapters and individual members.',
          'Encouraged a wide programme — coding competitions, content writing, gaming and social service.',
          'Advised starting with small events before attempting larger ones, and reporting every activity to ACM within 72 hours.',
        ],
      },
      {
        name: 'Mr. Vikram Kuna',
        title: 'Senior Engineering Manager\nCapgemini Engineering',
        keyPoints: [
          'Described how student chapters help members build lasting professional connections.',
          'Explained that competitions and chapter activities give students real-time experience alongside their coursework.',
          'Encouraged participation as a route to picking up skills not covered in the classroom.',
        ],
      },
      {
        name: 'Ms. G. Padmini',
        title: 'Chair, ACM BVRIT Student Chapter',
        keyPoints: [
          'Shared her personal journey into the chapter and the opportunities it opened up.',
          'Spoke on how ACM extends learning well beyond the classroom.',
          'Emphasised confidence and leadership as the qualities the chapter aims to build.',
        ],
      },
    ],
    outcomes: [
      'Formal launch of the BVRIT ACM Student Chapter and unveiling of the chapter logo.',
      'Office bearers were introduced and given charge of running the chapter.',
      'Members understood the recognition, awards and networking ACM offers.',
      'Students were encouraged to organise technical, creative and social service activities.',
      'The chapter committed to reporting every activity to ACM within 72 hours.',
    ],
    photos: [],
    galleryLink:
      'https://drive.google.com/drive/folders/16AFH4WbPsO3tYg8LSKO6cs-pDIqUgd1r?usp=drive_link',
  },

  {
    id: 'utkarsh',
    title: 'UTKARSH',
    tagline: 'The Opening Roar',
    series: 'UDGOSH 2026 — Day 1',
    status: 'completed',
    date: '20 July 2026',
    isoDate: '2026-07-20',
    time: '9:40 AM – 1:00 PM',
    venue: 'Auditorium, BVRIT, Narsapur',
    organizer: 'ACM Student Chapter, BVRIT',
    attendance: 184,
    description:
      'The opening of UDGOSH 2026, followed by a technical session on how AI is reshaping research and scholarly communication.',
    longDescription:
      'UTKARSH opened UDGOSH 2026, the chapter\'s five-day technical fest. After a devotional Ganesh song, Dr. Sanjay Dubey, Principal of BVRIT, delivered the inaugural address, followed by Dr. G. Uday Kiran on the vision behind the fest and Ms. Padmini, Chair of the chapter, on the five-day programme ahead. The technical session that followed traced how artificial intelligence is changing the way research is written, read and shared — from summarising dense papers to translating scholarly work across languages — before closing with an extended question-and-answer discussion and a felicitation ceremony.',
    highlights: [
      'Formal inauguration of UDGOSH 2026, the chapter\'s five-day technical fest.',
      'Inaugural address by Dr. Sanjay Dubey, Principal, BVRIT.',
      'Live demonstration of Saral AI summarising and translating real research papers.',
      'A deep dive into "Attention Is All You Need" and how the Transformer architecture led to today\'s language models.',
      '184 students, faculty and volunteers attended.',
    ],
    poster: utkarshPoster,
    speakers: [
      {
        name: 'Dr. Sanjay Dubey',
        title: 'Principal, BVRIT',
        keyPoints: [
          'Encouraged students to take part in technical events as a way to strengthen both knowledge and communication skills.',
          'Noted that events like UDGOSH help prepare students for what industry expects of them.',
          'Appreciated the chapter\'s effort in organising the fest and wished it success.',
        ],
      },
      {
        name: 'Dr. Rahul Sundar',
        title: 'Project Manager, Saral AI',
        talkTitle: 'Artificial Intelligence in Research and Scholarly Communication',
        keyPoints: [
          'Demonstrated Saral AI simplifying complex research papers, generating summaries and explaining technical concepts in plain language.',
          'Showed how the platform translates scholarly content across languages to widen who can access research.',
          'Explained why "Attention Is All You Need" reshaped natural language processing — replacing recurrent networks with the attention mechanism enabled faster training, better contextual understanding and greater scalability.',
          'Traced how that work became the foundation for modern large language models.',
          'Covered the role of context in language understanding, prompt engineering, and applications across education, healthcare and software development.',
          'Stressed ethical use and responsible adoption throughout.',
        ],
      },
    ],
    outcomes: [
      'Understanding of Generative AI and Large Language Models.',
      'Knowledge of AI applications in research and scholarly publishing.',
      'Awareness of multilingual AI systems and accessible knowledge sharing.',
      'Insights into Natural Language Processing techniques.',
      'Understanding of the future scope of AI in education and research.',
      'Motivation to explore emerging AI technologies and research opportunities.',
    ],
    photos: [
      photo('v1788177493/utkarsh-1_kawijo.jpg', ''),
      photo('v1788177486/utkarsh-2_ihyt4r.jpg', ''),
      photo('v1788177488/utkarsh-3_vr5bdk.jpg', ''),
      photo('v1788177489/utkarsh-4_qc9nhq.jpg', ''),
      photo('v1788177490/utkarsh-5_lic6uy.jpg', ''),
      photo('v1788177492/utkarsh-6_ivzxrs.jpg', ''),
    ],
  },

  {
    id: 'dhruva',
    title: 'DHRUVA',
    tagline: 'Understand Algorithmic Truth',
    series: 'UDGOSH 2026 — Day 2',
    status: 'completed',
    date: '21 July 2026',
    isoDate: '2026-07-21',
    time: '10:00 AM – 3:30 PM',
    venue: 'ELN Block, BVRIT, Narsapur',
    organizer: 'ACM Student Chapter, BVRIT',
    attendance: 105,
    description:
      'A three-round team coding contest, CodeCircuit, followed by technical sessions on data structures and algorithms.',
    longDescription:
      'DHRUVA paired competitive programming with expert instruction. The contest — CodeCircuit: Play. Think. Code. — ran online across three rounds. "Who Am I?" described languages, concepts and algorithms through creative and humorous clues for teams to identify. "Code Catch" asked participants to read short code fragments and predict their output under time pressure. The final qualifying round was a coding challenge in C, Java or Python, scored on correctness, test cases passed, execution efficiency and submission time. The top 15 teams on cumulative score advanced to the Final Coding Showdown. Two technical talks followed in the afternoon, and the day closed with certificate distribution and the prize ceremony.',
    highlights: [
      'CodeCircuit ran across three qualifying rounds — concept clues, code output prediction and a live coding challenge.',
      'The top 15 teams advanced to the Final Coding Showdown.',
      'MIGHTY-MONARCHS took first place with a ₹2,500 cash prize.',
      'Two technical talks connected contest problems to real software engineering.',
      '105 students from across departments took part.',
    ],
    poster: dhruvaPoster,
    speakers: [
      {
        name: 'Mr. D. Jagadeesh',
        title: 'Invited Speaker',
        talkTitle:
          'Significance of Data Structures and Algorithms for Competitive Programming & Beyond',
        keyPoints: [
          'Explained how a firm grasp of data structures and algorithms lets programmers solve complex problems systematically.',
          'Showed why the right algorithmic choice improves both execution speed and memory efficiency.',
          'Stressed continuous practice and learning to select the right approach for each type of problem.',
          'Encouraged regular participation in programming contests to build analytical ability and confidence.',
        ],
      },
      {
        name: 'Mr. S. Srinivasa Rao',
        title: 'Assistant Professor, BVRIT',
        talkTitle: 'Search Gets Smarter with the Right Data Structure',
        keyPoints: [
          'Started from linear and binary search, comparing their time complexities to show why algorithm selection matters.',
          'Moved from linear to non-linear structures, matching each to the problems it suits.',
          'Introduced binary search trees — insertion, deletion and search, with their complexities.',
          'Covered the limitations of unbalanced trees and introduced AVL trees as a self-balancing answer.',
          'Used visual illustrations of tree rotations and balancing to compare performance across structures.',
          'Argued that choosing the right data structure is fundamental to writing optimised, scalable programs.',
        ],
      },
    ],
    winners: [
      { position: 'First Prize', team: 'MIGHTY-MONARCHS', prize: '₹2,500' },
      { position: 'Second Prize', team: 'TEAM TITANS', prize: '₹1,500' },
      { position: 'Third Prize', team: 'TEAM CODEX', prize: '₹1,000' },
    ],
    outcomes: [
      'Stronger understanding of programming logic and problem-solving techniques.',
      'Improved analytical thinking through coding-based challenges.',
      'Better knowledge of Data Structures and Algorithms.',
      'Insights into algorithm optimisation and efficient coding practices.',
      'Awareness of the importance of DSA in competitive programming, technical interviews and software development.',
      'Enhanced teamwork, communication and time-management skills during coding contests.',
    ],
    photos: [
      photo('v1788177397/Dhruva-1_zqledd.jpg', ''),
      photo('v1788177398/Dhruva-2_hkeyj3.jpg', ''),
      photo('v1788177399/Dhruva-3_cfw65x.jpg', ''),
      photo('v1788177392/Dhruva-4_pq1nto.jpg', ''),
      photo('v1788177393/Dhruva-5_mdczm1.jpg', ''),
      photo('v1788177394/Dhruva-6_tvjlkm.jpg', ''),
      photo('v1788177395/Dhruva-7_daxlkw.jpg', ''),
      photo('v1788177396/Dhruva-8_khwbxi.jpg', ''),
    ],
  },

  {
    id: 'griva',
    title: 'GRIVA',
    tagline: 'The Pinnacle of Knowledge',
    series: 'UDGOSH 2026 — Day 3',
    status: 'completed',
    date: '22 July 2026',
    isoDate: '2026-07-22',
    time: '10:30 AM – 3:11 PM',
    venue: 'ELN Block, BVRIT, Narsapur',
    organizer: 'BVRIT ACM Student Chapter',
    collaboration: 'ACM Eminent Speaker Program (ESP)',
    attendance: 343,
    description:
      'An ACM Eminent Speaker Program lecture on concurrent programming, distributed systems and formal verification.',
    longDescription:
      'GRIVA was delivered under the ACM Eminent Speaker Program by Prof. Madhavan Mukund, Professor and Director of the Chennai Mathematical Institute. Anchored by Ms. K. Sri Snigdha, the session opened with a welcome from Ms. Padmini, Chair of the chapter, followed by remarks from Dr. G. Uday Kiran and the Principal. The morning lecture covered concurrent programming and distributed systems; the afternoon turned to the theoretical foundations of computing and formal verification. Both sessions closed with question-and-answer discussions, and Prof. Mukund was felicitated by Dr. G. Uday Kiran. At 343 participants, it is the chapter\'s largest event to date.',
    highlights: [
      'Held under the ACM Eminent Speaker Program, the chapter\'s first ESP session.',
      'Delivered by Prof. Madhavan Mukund, Director of CMI and former President of the ACM India Council.',
      '343 participants — the largest turnout of any chapter event so far.',
      'Covered concurrency and the CAP theorem in the morning, computability and formal verification in the afternoon.',
      'Two separate question-and-answer sessions ran with students and faculty.',
    ],
    poster: grivaPoster,
    speakers: [
      {
        name: 'Prof. Madhavan Mukund',
        title:
          'Professor and Director, Chennai Mathematical Institute (CMI), Chennai\nFormer President and Vice President, ACM India Council\nFellow, Indian Academy of Sciences',
        talkTitle: 'Beyond Sequential Thinking: Understanding Concurrent Programming',
        keyPoints: [
          'Opened with ACM\'s work in India, including research initiatives such as ROCS and the Chapter Activity Based Funding programme that supports student chapters.',
          'Distinguished concurrency from parallelism — concurrency manages tasks progressing independently, parallelism executes them simultaneously across cores.',
          'Explained why multicore architectures make concurrent design unavoidable in modern software.',
          'Worked through race conditions and the lost update problem using shared-variable examples.',
          'Introduced Peterson\'s Algorithm as an early software solution for mutual exclusion without special hardware.',
          'Covered memory models and why hardware optimisations produce weak memory behaviours programmers must reason about.',
          'Set out the three properties of distributed systems — consistency, availability and partition tolerance — and the trade-offs the CAP theorem forces on designers.',
          'Explained eventual consistency in large-scale databases and how replicated data types keep copies in step.',
          'Traced the theoretical foundations laid by Turing and Church, leading to computability and the Halting Problem.',
          'Closed on formal and deductive verification — establishing correctness by proof, and why that matters most in aerospace, medical, transport and financial systems.',
        ],
      },
    ],
    outcomes: [
      'The role and initiatives of the Association for Computing Machinery (ACM) and ACM India.',
      'The concepts of Concurrent Programming and its importance in modern multicore systems.',
      'The differences between concurrent and parallel programming.',
      'The fundamentals of Distributed Systems, including consistency, availability, partition tolerance and the CAP Theorem.',
      'Challenges such as race conditions, synchronisation and weak memory models.',
      'The theoretical foundations of computer science established by Alan Turing and Alonzo Church.',
      'The concepts of computability, undecidable problems and the Halting Problem.',
      'The principles and significance of Formal Verification and Deductive Verification in developing reliable software systems.',
    ],
    photos: [
      photo('v1788177285/Griva-1_ki38kn.jpg', ''),
      photo('v1788177287/Griva-2_smaauo.jpg', ''),
      photo('v1788177282/Griva-3_woezcq.jpg', ''),
      photo('v1788177282/Griva-4_xvwxjy.jpg', ''),
      photo('v1788177283/Griva-5_vw5wen.jpg', ''),
      photo('v1788177284/Griva-6_sbfauz.jpg', ''),
    ],
  },

  {
    id: 'ojas',
    title: 'OJAS',
    tagline: 'Faculty Hackathon',
    series: 'UDGOSH 2026',
    status: 'completed',
    date: '23 July 2026',
    isoDate: '2026-07-23',
    venue: 'ELN Block, BVRIT',
    organizer: 'ACM Student Chapter, BVRIT',
    description:
      'A hackathon pairing one faculty member with two students per team to build real-world solutions.',
    longDescription:
      'OJAS invited teams of one faculty member and two students to collaborate over an intensive six-hour hackathon, turning ideas into working prototypes with faculty mentorship.',
    poster: ojasPoster,
    photos: [],
  },

  {
    id: 'shreyas',
    title: 'SHREYAS',
    tagline: 'Legacy of Excellence',
    series: 'UDGOSH 2026',
    status: 'completed',
    date: '23 July 2026',
    isoDate: '2026-07-23',
    time: '2:00 PM – 3:35 PM',
    venue: 'ELN Block, BVRIT',
    organizer: 'ACM Student Chapter, BVRIT',
    attendance: 104,
    description:
      'An alumni interaction session on careers in data analytics, professional branding and industry readiness.',
    longDescription:
      'SHREYAS brought two BVRIT alumni back to campus to talk about the move from classroom to industry. Anchored by Ms. Nikhitha, the session opened with Dr. G. Uday Kiran welcoming and felicitating both speakers. The two talks covered careers in data analytics and how to build a professional presence, each followed by a question-and-answer session in which students asked about interview preparation, industry expectations and roles in AI.',
    highlights: [
      'Two BVRIT alumni returned to speak — from Bank of America and Providence India.',
      'A clear breakdown of how the Data Analyst and Data Engineer career paths differ.',
      'A live demonstration of Agentic AI preparing a professional self-introduction.',
      'Practical guidance on using LinkedIn and a project portfolio to show your work.',
      'Two question-and-answer sessions on interview preparation and careers in AI.',
    ],
    poster: shreyasPoster,
    speakers: [
      {
        name: 'Ms. Harshitha Balivada',
        title: 'Technical Analyst, Bank of America\nBVRIT Alumna, 2019–2023 Batch',
        talkTitle: 'Careers in Data Analytics',
        keyPoints: [
          'Traced her own path from BVRIT into the corporate industry.',
          'Separated the Data Analyst role — analysing and interpreting data for business insight — from the Data Engineer role, which builds and maintains data pipelines and infrastructure.',
          'Set out the responsibilities, skill sets and career paths attached to each.',
          'Urged students to get hands-on with cloud platforms such as AWS and Azure, which the industry relies on.',
          'Encouraged practising on real-world datasets to build problem-solving ability and employability.',
        ],
      },
      {
        name: 'Ms. Sravanthi Aramandla',
        title: 'Senior Software Engineer, Providence India\nBVRIT Alumna, 2020–2024 Batch',
        talkTitle: 'Consistency, Personal Branding and Industry Readiness',
        keyPoints: [
          'Opened with a video on consistency, and how disciplined effort compounds into career growth.',
          'Argued that technical knowledge alone is not enough — students also need to show their work.',
          'Recommended building a professional presence through LinkedIn and a portfolio of projects, achievements and certifications.',
          'Demonstrated Agentic AI preparing a professional self-introduction, showing how such tools help in interviews and networking.',
          'Closed on continuous learning and keeping pace with emerging technologies.',
        ],
      },
    ],
    outcomes: [
      'Clarity on the distinction between Data Analyst and Data Engineer roles and their career paths.',
      'Awareness of the technical skills and cloud platforms expected in the data industry.',
      'Understanding of how consistency and continuous learning drive long-term career growth.',
      'Practical guidance on building a professional presence through LinkedIn and a project portfolio.',
      'Exposure to Agentic AI tools for personal branding and interview preparation.',
      'Insight into industry expectations and the transition from campus to corporate life.',
    ],
    photos: [
      photo('v1788177173/shreyas-1_d2evqy.jpg', ''),
      photo('v1788177173/shreyas-2_bljxcp.jpg', ''),
      photo('v1788177172/shreyas-3_uoqkvv.jpg', ''),
      photo('v1788177172/shreyas-4_jehz3v.jpg', ''),
      photo('v1788177172/shreyas-5_lmyche.jpg', ''),
      photo('v1788177172/shreyas-6_ktjphy.jpg', ''),
      photo('v1788177173/shreyas-7_z6jd8h.jpg', ''),
    ],
  },
];

/** Events open for registration or currently running, earliest first. */
export const liveEvents = events
  .filter(e => e.status === 'live' || e.status === 'upcoming')
  .sort((a, b) => a.isoDate.localeCompare(b.isoDate));

/** Events already held, most recent first. */
export const pastEvents = events
  .filter(e => e.status === 'completed')
  .sort((a, b) => b.isoDate.localeCompare(a.isoDate));