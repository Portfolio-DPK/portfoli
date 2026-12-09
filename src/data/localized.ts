/**
 * English versions of the portfolio content. The Vietnamese originals stay in profile.ts, experience.ts and
 * projects.ts; the accessors below return the set for the language picked with the VI / EN switch.
 * Keep both languages in step with the two CV files (DoPhucKhang_CV_VI.pdf / DoPhucKhang_CV_EN.pdf).
 */
import { profileData, type ProfileData } from './profile';
import { timelineData, type TimelineItem } from './experience';
import { projectsData, type ProjectItem } from './projects';
import type { Lang } from '../lib/i18n';

const profileEn: ProfileData = {
  ...profileData,
  status: 'Looking for a Business Analyst / AI Business Analyst internship',
  typewriterRoles: ['Business Analyst Intern (looking)', 'AI Business Analyst', 'Digital Business Student'],
  tagline: 'Connecting business needs with data and AI solutions.',
  shortDescription:
    'Management Information Systems student aiming to become a Business Analyst / AI Business Analyst: clarifying requirements, modelling processes and analysing how AI can be applied to business operations.',
  about: {
    greeting: "Hello! I'm Đỗ Phúc Khang 👋",
    paragraphs: [
      'I am a Management Information Systems student, majoring in Digital Business and Artificial Intelligence, at the University of Economics and Law, VNU-HCM (GPA 3.2/4.0). Across three course projects (team leader of a 5-person team in one of them), I produced business analysis documentation (requirements, use cases, BPMN, ERD, business rules), analysed how AI could be applied to business processes, and built demo interfaces myself through vibe coding. I am looking for a Business Analyst internship.',
      'I am interested in understanding a company’s problem, analysing and clarifying requirements, modelling business processes, and proposing solutions that use data and AI to support better decisions.',
      'Working part-time in a coffee shop during university taught me to deal with customers: drawing out needs, listening, and staying eager to learn.',
    ],
    highlights: [
      'Writing functional and non-functional requirements, use cases, user stories and business rules; eliciting requirements through interviews and surveys',
      'Modelling BPMN, DFD, ERD and class diagrams in draw.io; sample interfaces in Figma (basic)',
      'Basic SQL; basic Excel (pivot tables, lookup functions)',
      'Analysing AI applications in business operations; building web prototypes through vibe coding',
      'Leading a team of 5: assigning tasks, tracking progress, aligning documents',
    ],
  },
  contactInfo: {
    ...profileData.contactInfo,
    location: 'Ho Chi Minh City, Vietnam',
    workingHours: 'Monday - Friday (office hours)',
    freelanceStatus: 'Looking for a Business Analyst / AI Business Analyst internship',
  },
};

const timelineEn: Record<string, Partial<TimelineItem>> = {
  'edu-1': {
    title: 'Management Information Systems, major in Digital Business and Artificial Intelligence',
    organization: 'University of Economics and Law, VNU-HCM (UEL)',
    location: 'Ho Chi Minh City, Vietnam',
    period: '2023 - 2027 (expected)',
    description: 'GPA 3.2/4.0. A programme combining management information systems, digital business and artificial intelligence.',
    skills: ['Management Information Systems', 'Digital Business', 'Artificial Intelligence'],
  },
};

type ProjectEn = Partial<Omit<ProjectItem, 'id' | 'gallery'>> & { gallery?: string[] };

const projectsEn: Record<string, ProjectEn> = {
  'uni-bridge': {
    title: 'UNI-BRIDGE: Connecting students and businesses through real projects',
    subtitle: 'Systems Analysis and Design course project (UEL, 03/2026)',
    description:
      'Analysis and design of a system where businesses post short-term projects, students apply, and the university tracks how well the matching works. A full BA cycle: interviews, surveys, Validation & Verification, BPMN, DFD, use cases, class diagram, ERD.',
    longDescription:
      'At many universities, project and internship information is scattered across Excel files, emails and Facebook groups: students do not know where their application stands, businesses spend a lot of time screening, and the university has no data to evaluate the results. UNI-BRIDGE proposes one central platform for three roles (student, business, administrator). The team of 5 gathered requirements through interviews and surveys, standardised them through Validation & Verification against SMART criteria, then modelled the system with BPMN, DFD, use case, sequence, activity and class diagrams and an ERD. A demo interface for each role accompanies the report.',
    tags: ['Requirements elicitation', 'Validation & Verification', 'Use Case', 'DFD', 'ERD'],
    year: 'Systems Analysis and Design course (03/2026)',
    role: 'Team member (team of 5)',
    features: [
      'Requirements elicited through interviews (students, businesses, the Business Relations office, administrators) and a survey used to set priorities',
      'Validation & Verification table: checks whether each requirement matches a real need and is clear enough to implement (SMART criteria)',
      '32 functional requirements in 7 groups, each with an ID and a priority; 7 non-functional requirements',
      '2 BPMN processes (project posting and approval, application and selection) with business rules and exception cases',
      'Context-level, level-0 and level-1 DFDs; 6 detailed use case specifications; activity and sequence diagrams',
      'Class diagram with 9 classes and an ERD for the whole system',
      'My part: Validation & Verification, review of the functional requirements, level-1 DFD for the application process, class diagram (with a teammate), sample interface in Figma; presented the DFD section',
    ],
    challenges:
      'Many early requirements were vague, for example "notify immediately" or "nice interface". The team rewrote them to be measurable: send an email and a web notification as soon as a business changes an application status; at most 3 clicks to reach a main feature. The scope also had to be cut (no payment, no AI matching) to fit 10 to 12 weeks.',
    gallery: [
      'Validation & Verification table',
      'Level-1 DFD: application and screening process',
      'Class diagram (9 classes)',
      'BPMN: project posting and approval process',
      'Overall use case diagram',
      'ERD of the whole system',
    ],
  },
  'fitfuel-plus': {
    title: 'FitFuel+: AI-integrated gym management',
    subtitle: 'Systems analysis and design project for a gym',
    description:
      'A gym management system covering the member lifecycle, a nutrition and equipment store, AI nutrition suggestions and care for members at risk of leaving. Comes with a full set of BA documents: requirements, use cases, ERD, BPMN.',
    longDescription:
      'FitFuel+ is a management system for a single gym (single-tenant) built around four pillars: the member lifecycle, a nutrition and equipment store, an AI engine (nutrition suggestions and a care queue for members at risk of leaving) and gamification (FitCoin reward points, achievement milestones, friend referrals). It has three user groups (gym owner, member, guest) and a detailed set of business analysis documents: problem statement, functional and non-functional requirements, use cases, data model, data flow diagrams, business rules and BPMN diagrams.',
    tags: ['Business Analysis', 'Use Case', 'BPMN', 'ERD', 'FR/NFR requirements'],
    year: 'Business Web Development course (06/2026)',
    role: 'Team leader (5 members)',
    features: [
      'A requirements set of about 73 functional requirements (FR) and 19 non-functional requirements (NFR)',
      'Use cases and permissions for three roles: gym owner, member, guest',
      'ERD data model (53 entities), data dictionary, DFD and business rules',
      'More than 10 BPMN diagrams: trial, membership, AI onboarding, workout log, renewal, referral, buying and renting equipment',
      'AI engine: nutrition suggestions and an AI Care Queue for members at risk of leaving',
      'Gamification with FitCoin; sandbox VNPay/MoMo payment is part of the system requirements',
      'My part: built the React interface for the main modules through vibe coding (AI tools), the AI recommendation module, the API integration with the backend, and wrote the system architecture description',
    ],
    challenges:
      'Limiting the scope to one gym (single-tenant) within 6 weeks for a small team, while still covering the full member lifecycle, sales and AI. The documents set measurable targets such as guest checkout in under 2 minutes and nutrition suggestions in under 2 seconds.',
    gallery: [
      'Overall 3-tier architecture',
      'AI pipeline for workout and nutrition suggestions',
      'Overall use case diagram',
      'BPMN: doing a workout and saving workout history',
      'BPMN: web checkout payment processing',
      'ERD of the whole system (53 entities)',
    ],
  },
  wanderhub: {
    title: 'WanderHUB: AI-made travel itineraries for Ho Chi Minh City',
    subtitle: 'An e-commerce website selling made-to-order travel itineraries',
    description:
      'A web app selling AI-generated travel itineraries for Ho Chi Minh City, with a freemium model of three plans, QR bank-transfer payment, driver booking and trip tracking on a map.',
    longDescription:
      'WanderHUB targets travellers, especially first-time visitors to Ho Chi Minh City and people who find traditional tours too rigid. Users enter their mood, budget, time window, area, interests and transport, and the system builds an itinerary from a list of real partner places. Because the service is sold on demand rather than as a ready-made product catalogue, the site drops the shopping cart and search and builds the flow from the itinerary planner to plan selection and payment. The business model is freemium: free users can create a limited number of itineraries and are then directed to the plans page. The website design document includes a self-assessment against Nielsen’s usability heuristics.',
    tags: ['E-commerce', 'Freemium model', 'User experience', 'Purchase flow design'],
    year: 'E-commerce course (06/2026)',
    role: 'Team member (team of 5)',
    features: [
      'Freemium model with three plans (Free, Basic, Premium, International traveller); plans are bought by QR bank transfer with a payment verification step',
      'AI itinerary planner based on mood, budget, time window, area, interests and transport',
      'Automatically assigned driver booking and trip tracking on a map',
      'Floating AI chatbot; paid partner suggestions kept separate from needs-based recommendations',
      'Single-page website (SPA) with more than 10 pages: about, plans, explore, reviews, contact, sign-in, itinerary planner',
      'Design report with a self-assessment against Nielsen’s 10 usability heuristics',
      'The demo interface was built by me through vibe coding (AI tools)',
    ],
    challenges:
      'Selling an intangible, made-to-order service instead of a product catalogue meant redesigning the purchase flow around the itinerary planner, and keeping paid advertising clearly separate from genuine needs-based suggestions to maintain user trust.',
  },
};

export const getProfile = (lang: Lang): ProfileData => (lang === 'en' ? profileEn : profileData);

export const getTimeline = (lang: Lang): TimelineItem[] =>
  lang === 'en' ? timelineData.map((t) => ({ ...t, ...timelineEn[t.id] })) : timelineData;

export const getProjects = (lang: Lang): ProjectItem[] => {
  if (lang !== 'en') return projectsData;
  return projectsData.map((p) => {
    const { gallery: captions, ...rest } = projectsEn[p.id] ?? {};
    return {
      ...p,
      ...rest,
      gallery: p.gallery?.map((g, i) => ({ ...g, caption: captions?.[i] ?? g.caption })),
    };
  });
};

/** The CV file that matches the language. */
export const cvFor = (lang: Lang) => {
  const p = profileData;
  return lang === 'en' ? p.cvUrl : p.cvUrlVi;
};

export const ui = {
  nav: { home: { vi: 'Trang chủ', en: 'Home' }, about: { vi: 'Giới thiệu', en: 'About' }, portfolio: { vi: 'Dự án', en: 'Portfolio' }, contact: { vi: 'Liên hệ', en: 'Contact' } },
  hero: { vi: ['Chào mừng đến với', 'Portfolio của mình'], en: ['Welcome to my', 'Portfolio'] },
  about: {
    title: { vi: 'Giới thiệu', en: 'About Me' },
    hi: { vi: 'Xin chào, mình là', en: "Hi, I'm" },
    cv: { vi: 'Xem CV', en: 'View CV' },
    projects: { vi: 'Xem dự án', en: 'View Projects' },
    education: { vi: 'Học vấn', en: 'Education' },
    experience: { vi: 'Kinh nghiệm', en: 'Experience' },
  },
  music: {
    l1: { vi: 'Một chút nhạc.', en: 'A little music.' },
    l2: { vi: 'Thật nhiều ý tưởng.', en: 'A lot of ideas.' },
    text: {
      vi: 'Nhạc đồng hành cùng mình mỗi khi làm việc và suy nghĩ. Đây là những bài mình hay nghe nhất.',
      en: 'Music keeps me company whenever I work and think. These are the songs I listen to most.',
    },
    youtube: { vi: 'Mở trên YouTube', en: 'Open on YouTube' },
    bad: { vi: 'Không phát được (video không cho nhúng)', en: "Can't play (embedding is disabled for this video)" },
  },
  showcase: {
    title: { vi: 'Dự án', en: 'Portfolio' },
    tabs: {
      projects: { vi: 'Dự án', en: 'Projects' },
      certificates: { vi: 'Chứng chỉ', en: 'Certificates' },
      awards: { vi: 'Giải thưởng', en: 'Awards' },
    },
    emptyProjects: { t: { vi: 'Sắp cập nhật', en: 'Coming soon' }, d: { vi: 'Các dự án sẽ được cập nhật sớm.', en: 'Projects will be added soon.' } },
    emptyCerts: { t: { vi: 'TOEIC', en: 'TOEIC' }, d: { vi: 'Còn tiếp...', en: 'To be continued...' } },
    emptyAwards: { t: { vi: 'Sắp cập nhật', en: 'Coming soon' }, d: { vi: 'Giải thưởng sẽ được cập nhật sau.', en: 'Awards will be added later.' } },
    details: { vi: 'Chi tiết', en: 'Details' },
    prev: { vi: 'Trước', en: 'Previous' },
    next: { vi: 'Sau', en: 'Next' },
  },
  modal: {
    close: { vi: 'Đóng cửa sổ', en: 'Close' },
    closeImg: { vi: 'Đóng ảnh', en: 'Close image' },
    open: { vi: 'Mở trang web', en: 'Open website' },
    overview: { vi: 'Tổng quan', en: 'Overview' },
    highlights: { vi: 'Điểm nổi bật', en: 'Highlights' },
    challenge: { vi: 'Thách thức & cách giải quyết', en: 'Challenge & how it was handled' },
    docs: { vi: 'Tài liệu phân tích', en: 'Analysis documents' },
    zoomHint: { vi: 'Bấm vào ảnh để xem rõ', en: 'Click an image to enlarge' },
    skills: { vi: 'Kỹ năng thể hiện', en: 'Skills shown' },
    report: { vi: 'Xem báo cáo (PDF)', en: 'View report (PDF, Vietnamese)' },
    github: { vi: 'Mã nguồn GitHub', en: 'GitHub repository' },
    live: { vi: 'Xem trang web', en: 'View website' },
    uiAlt: { vi: 'Giao diện', en: 'Interface of' },
  },
  contact: {
    title: { vi: 'Liên hệ', en: "Let's Connect" },
    find: { vi: 'Thông tin liên hệ', en: 'Find Me' },
    send: { vi: 'Gửi lời nhắn cho mình', en: 'Send me a message' },
    sendText: {
      vi: 'Có cơ hội hay câu hỏi nào? Để lại lời nhắn, mình sẽ phản hồi sớm nhất có thể.',
      en: "Have an opportunity or a question? Leave a note and I'll reply as soon as I can.",
    },
    name: { vi: 'Tên của bạn', en: 'Your name' },
    namePh: { vi: 'Nguyễn Văn A', en: 'Jane Nguyen' },
    email: { vi: 'Email của bạn', en: 'Your email' },
    message: { vi: 'Lời nhắn', en: 'Message' },
    messagePh: { vi: 'Viết lời nhắn của bạn...', en: 'Write your message...' },
    sending: { vi: 'Đang gửi...', en: 'Sending...' },
    submit: { vi: 'Gửi lời nhắn', en: 'Send message' },
    sentApi: { vi: 'Cảm ơn bạn! Lời nhắn đã được gửi.', en: 'Thanks! Your message has been sent.' },
    sentMail: { vi: 'Ứng dụng mail sẽ mở ra với nội dung đã soạn sẵn.', en: 'Your mail app should open with the message ready to send.' },
    error: { vi: 'Có lỗi xảy ra. Bạn vui lòng gửi email trực tiếp cho mình tại', en: 'Something went wrong. Please email me directly at' },
    rights: { vi: 'Bảo lưu mọi quyền.', en: 'All Rights Reserved.' },
  },
  lang: { label: { vi: 'Ngôn ngữ', en: 'Language' } },
};
