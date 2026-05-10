import type {
  PublicActivitySignalRecord,
  PublicChallengeRecord,
  PublicChallengeSolutionLinkRecord,
  PublicCompanyProfileRecord,
  PublicPlatformMetricsRecord,
  PublicSectorActivityRecord,
  PublicSectorRecord,
  PublicSolutionRecord,
} from "@/domain/public-records";
import { sectorSeeds } from "@/domain/sectors";

type DemoSnapshot = {
  challengeLinks: PublicChallengeSolutionLinkRecord[];
  challenges: PublicChallengeRecord[];
  companies: PublicCompanyProfileRecord[];
  metrics: PublicPlatformMetricsRecord;
  sectorActivity: PublicSectorActivityRecord[];
  sectors: PublicSectorRecord[];
  signals: PublicActivitySignalRecord[];
  solutions: PublicSolutionRecord[];
};

type DemoCompanySeed = Omit<
  PublicCompanyProfileRecord,
  "publishedChallengeCount" | "publishedSolutionCount"
>;

type DemoChallengeSeed = Omit<PublicChallengeRecord, "linkedSolutionCount">;
type DemoSolutionSeed = Omit<PublicSolutionRecord, "linkedChallengeCount">;

type ChallengeTheme = {
  focus: string;
  goal: string;
  slug: string;
  title: string;
};

type ChallengeContext = {
  detail: string;
  label: string;
  slug: string;
  stakeholder: string;
};

type SolutionTheme = {
  benefit: string;
  capability: string;
  slug: string;
  title: string;
};

type DemoSectorDefinition = {
  challengeProblemLead: string;
  challengeTargetCount: number;
  companySlugs: readonly string[];
  contexts: readonly ChallengeContext[];
  matchedChallengeTargetCount: number;
  operatorLabel: string;
  sectorSlug: string;
  solutionCompanySlugs: readonly string[];
  solutionTargetCount: number;
  solutionThemes: readonly SolutionTheme[];
  themes: readonly ChallengeTheme[];
};

const BASE_PUBLISHED_AT = Date.parse("2026-04-07T09:00:00.000Z");
const HOUR = 3_600_000;
const DAY = 86_400_000;

const accessModels: readonly PublicSolutionRecord["accessModel"][] = [
  "free",
  "paid",
  "contact",
];

function atOffset(days: number, hourShift = 0) {
  return new Date(BASE_PUBLISHED_AT - days * DAY - hourShift * HOUR).toISOString();
}

function challengeTheme(
  slug: string,
  title: string,
  focus: string,
  goal: string,
): ChallengeTheme {
  return { focus, goal, slug, title };
}

function challengeContext(
  slug: string,
  label: string,
  detail: string,
  stakeholder: string,
): ChallengeContext {
  return { detail, label, slug, stakeholder };
}

function solutionTheme(
  slug: string,
  title: string,
  capability: string,
  benefit: string,
): SolutionTheme {
  return { benefit, capability, slug, title };
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

const companySeeds: readonly DemoCompanySeed[] = [
  {
    activeSince: "2024",
    city: "Abu Dhabi",
    countryCode: "AE",
    description:
      "Federal education authority coordinating national policy, public learning priorities, curriculum direction, and cross-emirate implementation.",
    headquartersLabel: "Abu Dhabi, UAE",
    iconKey: "landmark",
    id: "demo-company-moe",
    institutionType: "Government",
    logoPath: null,
    name: "Ministry of Education",
    privacyLevel: "Public",
    sectorFocus: "National policy, curriculum, assessment, and system coordination",
    slug: "moe",
    websiteUrl: "https://www.moe.gov.ae",
  },
  {
    activeSince: "2024",
    city: "Dubai",
    countryCode: "AE",
    description:
      "National operator for government schools, focused on school operations, learner support, staffing, and public K-12 performance.",
    headquartersLabel: "Dubai, UAE",
    iconKey: "school",
    id: "demo-company-ese",
    institutionType: "School",
    logoPath: null,
    name: "Emirates Schools Establishment",
    privacyLevel: "Verified",
    sectorFocus: "Public K-12 operations and school network improvement",
    slug: "ese",
    websiteUrl: "https://www.ese.gov.ae",
  },
  {
    activeSince: "2024",
    city: "Abu Dhabi",
    countryCode: "AE",
    description:
      "Emirate-level education authority supporting school quality, learner wellbeing, licensing, and strategic education programs.",
    headquartersLabel: "Abu Dhabi, UAE",
    iconKey: "landmark",
    id: "demo-company-adek",
    institutionType: "Government",
    logoPath: null,
    name: "Abu Dhabi Department of Education and Knowledge",
    privacyLevel: "Protected",
    sectorFocus: "School quality, wellbeing, licensing, and policy delivery",
    slug: "adek",
    websiteUrl: "https://www.adek.gov.ae",
  },
  {
    activeSince: "2024",
    city: "Dubai",
    countryCode: "AE",
    description:
      "Education regulator and strategy body supporting private education quality, parent transparency, and future-ready learning in Dubai.",
    headquartersLabel: "Dubai, UAE",
    iconKey: "shield",
    id: "demo-company-khda",
    institutionType: "Government",
    logoPath: null,
    name: "Knowledge and Human Development Authority",
    privacyLevel: "Public",
    sectorFocus: "Private education regulation, transparency, and quality",
    slug: "khda",
    websiteUrl: "https://web.khda.gov.ae",
  },
  {
    activeSince: "2024",
    city: "Dubai",
    countryCode: "AE",
    description:
      "Private school network operating multiple curricula and large-scale student support programs across the UAE.",
    headquartersLabel: "Dubai, UAE",
    iconKey: "shield",
    id: "demo-company-gems",
    institutionType: "School",
    logoPath: null,
    name: "GEMS Education",
    privacyLevel: "Verified",
    sectorFocus: "Private K-12 operations, curriculum diversity, and learner success",
    slug: "gems-education",
    websiteUrl: "https://www.gemseducation.com",
  },
  {
    activeSince: "2024",
    city: "Dubai",
    countryCode: "AE",
    description:
      "Private education operator focused on bilingual pathways, school leadership, student wellbeing, and parent engagement.",
    headquartersLabel: "Dubai, UAE",
    iconKey: "academy",
    id: "demo-company-taaleem",
    institutionType: "School",
    logoPath: null,
    name: "Taaleem",
    privacyLevel: "Verified",
    sectorFocus: "Private K-12 school improvement and parent engagement",
    slug: "taaleem",
    websiteUrl: "https://www.taaleem.ae",
  },
  {
    activeSince: "2024",
    city: "Abu Dhabi",
    countryCode: "AE",
    description:
      "Research-intensive university advancing science, engineering, student success, and national research capacity.",
    headquartersLabel: "Abu Dhabi, UAE",
    iconKey: "graduation-cap",
    id: "demo-company-khalifa",
    institutionType: "University",
    logoPath: null,
    name: "Khalifa University",
    privacyLevel: "Verified",
    sectorFocus: "STEM education, research collaboration, and student retention",
    slug: "khalifa-university",
    websiteUrl: "https://www.ku.ac.ae",
  },
  {
    activeSince: "2024",
    city: "Al Ain",
    countryCode: "AE",
    description:
      "Flagship national university supporting higher education access, research governance, and institutional knowledge creation.",
    headquartersLabel: "Al Ain, UAE",
    iconKey: "graduation-cap",
    id: "demo-company-uaeu",
    institutionType: "University",
    logoPath: null,
    name: "United Arab Emirates University",
    privacyLevel: "Verified",
    sectorFocus: "Higher education, research governance, and student pathways",
    slug: "uaeu",
    websiteUrl: "https://www.uaeu.ac.ae",
  },
  {
    activeSince: "2024",
    city: "Abu Dhabi",
    countryCode: "AE",
    description:
      "National university with emphasis on teacher preparation, applied learning, bilingual development, and public service.",
    headquartersLabel: "Abu Dhabi, UAE",
    iconKey: "graduation-cap",
    id: "demo-company-zayed",
    institutionType: "University",
    logoPath: null,
    name: "Zayed University",
    privacyLevel: "Verified",
    sectorFocus: "Teacher preparation, academic advising, and graduate readiness",
    slug: "zayed-university",
    websiteUrl: "https://www.zu.ac.ae",
  },
  {
    activeSince: "2024",
    city: "Abu Dhabi",
    countryCode: "AE",
    description:
      "Applied higher education network supporting employability, faculty readiness, and industry-aligned credentials.",
    headquartersLabel: "Abu Dhabi, UAE",
    iconKey: "graduation-cap",
    id: "demo-company-hct",
    institutionType: "University",
    logoPath: null,
    name: "Higher Colleges of Technology",
    privacyLevel: "Protected",
    sectorFocus: "Applied learning, faculty development, and workforce pathways",
    slug: "hct",
    websiteUrl: "https://hct.ac.ae",
  },
  {
    activeSince: "2024",
    city: "Abu Dhabi",
    countryCode: "AE",
    description:
      "Advanced research institution translating science and technology programs into national capability and applied innovation.",
    headquartersLabel: "Abu Dhabi, UAE",
    iconKey: "flask",
    id: "demo-company-tii",
    institutionType: "Research",
    logoPath: null,
    name: "Technology Innovation Institute",
    privacyLevel: "Protected",
    sectorFocus: "Research translation, secure collaboration, and talent pathways",
    slug: "technology-innovation-institute",
    websiteUrl: "https://www.tii.ae",
  },
  {
    activeSince: "2024",
    city: "Abu Dhabi",
    countryCode: "AE",
    description:
      "Digital learning provider building AI-enabled learning platforms, assessment tools, and curriculum-aligned content.",
    headquartersLabel: "Abu Dhabi, UAE",
    iconKey: "monitor-book",
    id: "demo-company-alef",
    institutionType: "EdTech",
    logoPath: null,
    name: "Alef Education",
    privacyLevel: "Verified",
    sectorFocus: "Digital learning platforms, analytics, and content alignment",
    slug: "alef-education",
    websiteUrl: "https://www.alefeducation.com",
  },
  {
    activeSince: "2024",
    city: "Dubai",
    countryCode: "AE",
    description:
      "Knowledge-focused foundation supporting literacy, research, publishing, and youth capability programs across the region.",
    headquartersLabel: "Dubai, UAE",
    iconKey: "hand-heart",
    id: "demo-company-mbrf",
    institutionType: "Foundation",
    logoPath: null,
    name: "Mohammed bin Rashid Al Maktoum Knowledge Foundation",
    privacyLevel: "Public",
    sectorFocus: "Knowledge programs, literacy, research, and social impact",
    slug: "mbrf",
    websiteUrl: "https://mbrf.ae",
  },
];

const sectorDefinitions: readonly DemoSectorDefinition[] = [
  {
    challengeProblemLead:
      "National education directives need consistent implementation evidence across emirates, providers, and learner groups.",
    challengeTargetCount: 29,
    companySlugs: ["moe", "adek", "khda"],
    contexts: [
      challengeContext("federal-policy-teams", "Federal Policy Teams", "cross-emirate policy rollout", "ministry steering committees"),
      challengeContext("inspection-and-quality", "Inspection and Quality Cycles", "school inspection and quality assurance windows", "quality directors"),
      challengeContext("curriculum-and-assessment", "Curriculum and Assessment Units", "curriculum, testing, and standards alignment", "assessment boards"),
      challengeContext("strategic-programs", "Strategic Program Offices", "national education transformation programs", "executive sponsors"),
    ],
    matchedChallengeTargetCount: 14,
    operatorLabel: "Policy, standards, and transformation teams",
    sectorSlug: "moe",
    solutionCompanySlugs: ["moe", "alef-education", "khda"],
    solutionTargetCount: 8,
    solutionThemes: [
      solutionTheme("national-policy-delivery-control-tower", "National Policy Delivery Control Tower", "a milestone, risk, and evidence workspace for ministry directives", "coordinate policy execution with clear ownership and escalation paths"),
      solutionTheme("curriculum-standards-alignment-engine", "Curriculum Standards Alignment Engine", "automated mapping between lesson evidence, standards, and assessment outcomes", "reduce manual curriculum audit time while improving comparability"),
      solutionTheme("education-data-trust-framework", "Education Data Trust Framework", "role-based data governance patterns for schools, universities, and providers", "share public-safe insights without exposing sensitive learner records"),
      solutionTheme("national-attendance-early-warning", "National Attendance Early-Warning Model", "attendance risk scoring with school-level intervention playbooks", "detect disengagement before it becomes persistent absence"),
      solutionTheme("ai-readiness-assurance-kit", "AI Readiness Assurance Kit", "AI use-case intake, ethics review, and evidence capture for education teams", "scale AI pilots with a consistent governance standard"),
      solutionTheme("strategic-program-benefits-ledger", "Strategic Program Benefits Ledger", "benefits tracking for ministry programs from launch to measurable outcome", "connect investments to learner and institution outcomes"),
      solutionTheme("parent-transparency-dashboard", "Parent Transparency Dashboard", "public-safe dashboards for school quality, service response, and improvement themes", "increase trust with clear and comparable information"),
      solutionTheme("national-credential-pathway-map", "National Credential Pathway Map", "a searchable map of credentials, pathways, and transition requirements", "make student progression routes easier to plan"),
    ],
    themes: [
      challengeTheme("policy-implementation-evidence", "Policy Implementation Evidence", "implementation evidence for national directives", "compare progress without waiting for manual reporting cycles"),
      challengeTheme("curriculum-equity-monitoring", "Curriculum Equity Monitoring", "equitable curriculum delivery across school types", "identify gaps before inspection or assessment periods"),
      challengeTheme("assessment-readiness-visibility", "Assessment Readiness Visibility", "readiness indicators for national and international assessments", "focus support on schools with the highest preparation risk"),
      challengeTheme("ai-governance-in-education", "AI Governance in Education", "safe AI adoption across classrooms and institutions", "approve high-value use cases with clear safeguards"),
      challengeTheme("student-data-privacy-controls", "Student Data Privacy Controls", "privacy controls for student data sharing", "enable analytics while protecting learner identity"),
      challengeTheme("teacher-workforce-planning", "Teacher Workforce Planning", "teacher supply, demand, and specialization gaps", "plan recruitment and upskilling with earlier warning"),
      challengeTheme("arabic-identity-outcomes", "Arabic and Identity Outcomes", "Arabic language, culture, and identity learning outcomes", "track support needs across curricula and age groups"),
      challengeTheme("inclusive-education-compliance", "Inclusive Education Compliance", "inclusive education support and accommodation evidence", "ensure students of determination receive consistent services"),
    ],
  },
  {
    challengeProblemLead:
      "Public schools need timely operational insight to improve attendance, staffing, wellbeing, and learning continuity at scale.",
    challengeTargetCount: 28,
    companySlugs: ["ese", "moe", "adek"],
    contexts: [
      challengeContext("cycle-one-schools", "Cycle 1 Schools", "early primary classrooms and family engagement workflows", "school principals"),
      challengeContext("cycle-two-schools", "Cycle 2 Schools", "middle-years academic and behavior support programs", "regional superintendents"),
      challengeContext("secondary-schools", "Secondary Schools", "upper secondary progression, counseling, and exam preparation", "cluster leaders"),
      challengeContext("remote-communities", "Remote Community Schools", "smaller campuses with transport and staffing constraints", "operations directors"),
    ],
    matchedChallengeTargetCount: 14,
    operatorLabel: "Public school leadership teams",
    sectorSlug: "public-schools",
    solutionCompanySlugs: ["ese", "moe", "alef-education"],
    solutionTargetCount: 8,
    solutionThemes: [
      solutionTheme("school-attendance-intervention-hub", "School Attendance Intervention Hub", "attendance triage, family outreach, and counselor routing in one workflow", "reduce chronic absence with earlier and more coordinated intervention"),
      solutionTheme("teacher-load-balancing-planner", "Teacher Load Balancing Planner", "teacher allocation modeling across campuses, subjects, and timetable pressure", "balance workloads and reduce avoidable substitution gaps"),
      solutionTheme("student-wellbeing-signal-room", "Student Wellbeing Signal Room", "wellbeing signal capture from attendance, behavior, and counselor notes", "prioritize support before academic performance declines"),
      solutionTheme("public-school-resource-optimizer", "Public School Resource Optimizer", "resource scenario planning for labs, buses, classrooms, and specialist staff", "allocate scarce resources based on learner impact"),
      solutionTheme("learning-recovery-sprint-kit", "Learning Recovery Sprint Kit", "short-cycle diagnostic grouping and intervention plans for core skills", "close foundational gaps after absence or transition"),
      solutionTheme("principal-operations-scorecard", "Principal Operations Scorecard", "a weekly operating scorecard for school leadership routines", "make improvement meetings evidence-led and consistent"),
      solutionTheme("family-engagement-routing-system", "Family Engagement Routing System", "parent contact prioritization, message templates, and follow-up tracking", "improve responsiveness without overloading staff"),
      solutionTheme("school-transport-risk-model", "School Transport Risk Model", "transport punctuality, route exceptions, and attendance correlation analysis", "identify travel patterns that affect attendance"),
    ],
    themes: [
      challengeTheme("absenteeism-prediction", "Absenteeism Prediction", "attendance risk patterns and intervention timing", "reach students before learning gaps widen"),
      challengeTheme("learning-recovery-prioritization", "Learning Recovery Prioritization", "core-skill gaps after transitions or absence", "target support to the learners who need it most"),
      challengeTheme("school-resource-allocation", "School Resource Allocation", "teacher, lab, bus, and classroom allocation pressure", "match resources to student need with less manual coordination"),
      challengeTheme("student-wellbeing-escalation", "Student Wellbeing Escalation", "wellbeing cases that require counselor or leadership attention", "route support consistently and respectfully"),
      challengeTheme("principal-reporting-burden", "Principal Reporting Burden", "manual operational reporting for school leaders", "free leaders to spend more time on instructional improvement"),
      challengeTheme("substitute-teacher-continuity", "Substitute Teacher Continuity", "learning continuity during teacher absence", "keep lesson progression stable when staffing changes"),
      challengeTheme("parent-response-follow-up", "Parent Response Follow-Up", "parent contact attempts and response outcomes", "close communication loops faster"),
      challengeTheme("assessment-intervention-grouping", "Assessment Intervention Grouping", "diagnostic assessment grouping for targeted support", "turn assessment evidence into action quickly"),
    ],
  },
  {
    challengeProblemLead:
      "Private school operators need comparable evidence across curricula, campuses, and parent expectations without creating extra teacher workload.",
    challengeTargetCount: 28,
    companySlugs: ["gems-education", "taaleem", "khda"],
    contexts: [
      challengeContext("british-curriculum", "British Curriculum Campuses", "British curriculum progression and inspection preparation", "school improvement directors"),
      challengeContext("american-curriculum", "American Curriculum Campuses", "credit tracking, standards evidence, and parent reporting", "academic principals"),
      challengeContext("ib-schools", "IB and Bilingual Schools", "inquiry learning evidence and multilingual progression", "curriculum leads"),
      challengeContext("multi-campus-operators", "Multi-Campus Operators", "group-wide operations across brands and campuses", "operator executives"),
    ],
    matchedChallengeTargetCount: 14,
    operatorLabel: "Private school operators and curriculum teams",
    sectorSlug: "private-schools",
    solutionCompanySlugs: ["gems-education", "taaleem", "alef-education"],
    solutionTargetCount: 8,
    solutionThemes: [
      solutionTheme("multi-curriculum-learning-analytics", "Multi-Curriculum Learning Analytics", "curriculum-aware progress dashboards across campuses and grade bands", "compare learning gaps without flattening curriculum differences"),
      solutionTheme("parent-experience-command-center", "Parent Experience Command Center", "case routing, sentiment themes, and response-time analytics", "improve parent trust and reduce unresolved service loops"),
      solutionTheme("teacher-retention-risk-lens", "Teacher Retention Risk Lens", "workload, engagement, and turnover signal modeling", "retain high-performing educators with earlier support"),
      solutionTheme("hybrid-learning-quality-review", "Hybrid Learning Quality Review", "evidence checks for blended lessons, participation, and feedback cycles", "keep hybrid learning consistent and accountable"),
      solutionTheme("campus-benchmarking-pack", "Campus Benchmarking Pack", "like-for-like operating and learning comparisons across schools", "surface transferable practices between campuses"),
      solutionTheme("sen-accommodation-tracker", "Inclusion Accommodation Tracker", "student support plans, accommodations, and review evidence", "improve inclusion consistency across classrooms"),
      solutionTheme("enrolment-transition-forecast", "Enrolment Transition Forecast", "student movement, capacity, and pathway forecasting", "plan staffing and spaces before enrolment pressure arrives"),
      solutionTheme("curriculum-evidence-portfolio", "Curriculum Evidence Portfolio", "inspection-ready evidence capture tied to curriculum standards", "reduce audit preparation effort for teachers and leaders"),
    ],
    themes: [
      challengeTheme("personalised-learning-gaps", "Personalised Learning Gaps", "personalized learning gaps across hybrid and in-person classrooms", "recommend support without overwhelming teachers"),
      challengeTheme("parent-service-transparency", "Parent Service Transparency", "parent service requests and response quality", "build trust through clear accountability"),
      challengeTheme("teacher-retention-signals", "Teacher Retention Signals", "teacher workload, engagement, and retention risks", "respond to staff pressure before resignation cycles"),
      challengeTheme("multi-curriculum-comparison", "Multi-Curriculum Comparison", "learning evidence across British, American, IB, and bilingual pathways", "compare progress fairly across curricula"),
      challengeTheme("student-support-plan-followthrough", "Student Support Plan Follow-Through", "student support plan completion and review evidence", "make inclusion supports visible and consistent"),
      challengeTheme("digital-homework-quality", "Digital Homework Quality", "homework quality and feedback loops in digital platforms", "improve student practice without increasing marking load"),
      challengeTheme("campus-capacity-planning", "Campus Capacity Planning", "class size, specialist room, and enrolment capacity signals", "anticipate demand before timetables are fixed"),
      challengeTheme("inspection-evidence-readiness", "Inspection Evidence Readiness", "inspection evidence spread across systems and teams", "prepare confidently with less late-stage collection"),
    ],
  },
  {
    challengeProblemLead:
      "Higher education institutions need stronger student-success, research, employability, and faculty development evidence across academic units.",
    challengeTargetCount: 28,
    companySlugs: ["khalifa-university", "uaeu", "zayed-university", "hct"],
    contexts: [
      challengeContext("first-year-cohorts", "First-Year Cohorts", "transition from school to university and early academic risk", "student success deans"),
      challengeContext("research-intensive-programs", "Research-Intensive Programs", "research labs, graduate programs, and funded projects", "research offices"),
      challengeContext("applied-programs", "Applied Programs", "work-integrated learning and industry credential pathways", "program chairs"),
      challengeContext("faculty-development", "Faculty Development Units", "faculty digital pedagogy, AI readiness, and teaching quality", "academic affairs leaders"),
    ],
    matchedChallengeTargetCount: 14,
    operatorLabel: "University academic and research teams",
    sectorSlug: "universities-he",
    solutionCompanySlugs: ["khalifa-university", "uaeu", "hct", "alef-education"],
    solutionTargetCount: 8,
    solutionThemes: [
      solutionTheme("first-year-success-radar", "First-Year Success Radar", "academic, attendance, advising, and belonging signals for first-year students", "reduce attrition through earlier and more humane support"),
      solutionTheme("research-data-governance-vault", "Research Data Governance Vault", "project-level access controls, consent records, and IP-aware data sharing", "accelerate collaboration while protecting research assets"),
      solutionTheme("faculty-digital-literacy-academy", "Faculty Digital Literacy Academy", "competency pathways, practice labs, and evidence of teaching innovation", "scale faculty readiness without one-off workshops"),
      solutionTheme("employability-pathway-dashboard", "Employability Pathway Dashboard", "skills, internships, capstones, and employer feedback in one progression view", "connect programs to labor-market readiness"),
      solutionTheme("academic-advising-caseboard", "Academic Advising Caseboard", "student caseload prioritization and intervention documentation", "make advising more proactive and consistent"),
      solutionTheme("graduate-research-milestone-tracker", "Graduate Research Milestone Tracker", "milestone, ethics, publication, and supervision workflow tracking", "reduce delays in graduate research progression"),
      solutionTheme("credit-transfer-rules-engine", "Credit Transfer Rules Engine", "transparent mapping of equivalencies, prerequisites, and pathway rules", "speed transfer decisions and reduce student uncertainty"),
      solutionTheme("ai-course-review-workbench", "AI Course Review Workbench", "AI-assisted review of outcomes, assessments, rubrics, and workload", "improve course quality while preserving faculty oversight"),
    ],
    themes: [
      challengeTheme("first-year-dropout-risk", "First-Year Dropout Risk", "dropout risk in first-year university programs", "intervene before students disengage academically or socially"),
      challengeTheme("research-data-sharing", "Research Data Sharing", "secure shared research data governance", "collaborate across institutions without exposing sensitive data"),
      challengeTheme("faculty-digital-literacy", "Faculty Digital Literacy", "faculty digital literacy training at scale", "raise digital teaching capability across departments"),
      challengeTheme("academic-advising-load", "Academic Advising Load", "advisor caseload prioritization and student follow-through", "focus advising effort where it changes outcomes"),
      challengeTheme("employability-skills-evidence", "Employability Skills Evidence", "evidence of graduate skills and employer readiness", "connect program learning to employment outcomes"),
      challengeTheme("credit-transfer-friction", "Credit Transfer Friction", "credit transfer and pathway recognition delays", "make student mobility smoother and more transparent"),
      challengeTheme("graduate-research-delays", "Graduate Research Delays", "graduate research milestone delays and supervision gaps", "keep research progression visible and supported"),
      challengeTheme("ai-enabled-course-quality", "AI-Enabled Course Quality", "safe AI use in course review and assessment design", "improve quality without weakening academic judgment"),
    ],
  },
  {
    challengeProblemLead:
      "Research institutions need trusted collaboration infrastructure for data, IP, talent, labs, and translation into national impact.",
    challengeTargetCount: 27,
    companySlugs: ["technology-innovation-institute", "khalifa-university", "uaeu"],
    contexts: [
      challengeContext("joint-funded-projects", "Joint Funded Projects", "multi-party grants, milestones, and research outputs", "principal investigators"),
      challengeContext("secure-lab-networks", "Secure Lab Networks", "sensitive datasets, lab access, and controlled environments", "research security teams"),
      challengeContext("innovation-commercialization", "Innovation Commercialization", "IP disclosure, prototypes, and partner validation", "innovation offices"),
      challengeContext("research-talent-pathways", "Research Talent Pathways", "graduate, postdoctoral, and specialist researcher pathways", "research deans"),
    ],
    matchedChallengeTargetCount: 14,
    operatorLabel: "Research office and innovation lab teams",
    sectorSlug: "research-institutions",
    solutionCompanySlugs: ["technology-innovation-institute", "khalifa-university", "uaeu"],
    solutionTargetCount: 7,
    solutionThemes: [
      solutionTheme("federated-research-data-room", "Federated Research Data Room", "secure workspaces for governed data access and audit trails", "enable collaboration without copying sensitive datasets"),
      solutionTheme("ip-disclosure-to-partner-workflow", "IP Disclosure-to-Partner Workflow", "structured IP disclosure, validation, and partner matching workflows", "move research outputs toward adoption faster"),
      solutionTheme("lab-capacity-exchange", "Lab Capacity Exchange", "shared visibility of equipment, specialist availability, and booking constraints", "improve utilization of expensive research infrastructure"),
      solutionTheme("grant-milestone-assurance-board", "Grant Milestone Assurance Board", "funding milestone, deliverable, and risk tracking for research projects", "reduce late reporting and improve sponsor confidence"),
      solutionTheme("research-talent-map", "Research Talent Map", "skills, supervision, and project availability mapping for researchers", "match talent to national priority projects"),
      solutionTheme("ethics-review-routing-kit", "Ethics Review Routing Kit", "ethics intake, risk triage, and evidence collection templates", "shorten review cycles without weakening oversight"),
      solutionTheme("national-research-impact-index", "National Research Impact Index", "translation, citation, partnership, and adoption measures in one scorecard", "show national value beyond publication counts"),
    ],
    themes: [
      challengeTheme("shared-research-data-governance", "Shared Research Data Governance", "shared research data governance across institutions", "collaborate with clear access, consent, and IP controls"),
      challengeTheme("research-ip-commercialization", "Research IP Commercialization", "IP disclosure and commercialization pathways", "connect promising research to partners faster"),
      challengeTheme("lab-equipment-utilization", "Lab Equipment Utilization", "specialized lab and equipment utilization", "increase access while reducing idle capacity"),
      challengeTheme("grant-milestone-risk", "Grant Milestone Risk", "grant milestone risk and reporting delays", "spot delivery issues before sponsor confidence is affected"),
      challengeTheme("research-ethics-throughput", "Research Ethics Throughput", "ethics review throughput for multi-site studies", "reduce delays while protecting participants"),
      challengeTheme("research-talent-matching", "Research Talent Matching", "researcher skills and project matching", "connect talent to national priority work"),
      challengeTheme("cross-institution-publication-tracking", "Cross-Institution Publication Tracking", "multi-institution publication and attribution tracking", "recognize collaboration fairly"),
      challengeTheme("prototype-validation-access", "Prototype Validation Access", "access to schools, universities, and partners for prototype validation", "test research outputs with the right users"),
    ],
  },
  {
    challengeProblemLead:
      "Education technology providers need trusted alignment with curriculum, privacy, accessibility, and measurable learning outcomes.",
    challengeTargetCount: 28,
    companySlugs: ["alef-education", "gems-education", "moe"],
    contexts: [
      challengeContext("platform-product-teams", "Platform Product Teams", "product roadmaps and learning analytics features", "product leaders"),
      challengeContext("content-authoring-teams", "Content Authoring Teams", "digital lesson authoring and curriculum mapping", "content directors"),
      challengeContext("school-implementation-teams", "School Implementation Teams", "rollout, teacher adoption, and helpdesk support", "implementation managers"),
      challengeContext("data-and-security-teams", "Data and Security Teams", "privacy, integration, and responsible AI controls", "security reviewers"),
    ],
    matchedChallengeTargetCount: 14,
    operatorLabel: "EdTech product, data, and implementation teams",
    sectorSlug: "edtech-providers",
    solutionCompanySlugs: ["alef-education", "moe", "gems-education"],
    solutionTargetCount: 7,
    solutionThemes: [
      solutionTheme("curriculum-mapping-api", "Curriculum Mapping API", "standards-aware tagging and evidence checks for digital content", "keep lessons aligned as curricula evolve"),
      solutionTheme("student-data-minimization-kit", "Student Data Minimization Kit", "privacy-by-design data fields, retention rules, and consent evidence", "reduce privacy risk while preserving useful analytics"),
      solutionTheme("adaptive-learning-impact-lab", "Adaptive Learning Impact Lab", "A/B evidence, learning gain measures, and teacher feedback loops", "prove impact before large-scale rollout"),
      solutionTheme("accessibility-review-automation", "Accessibility Review Automation", "content checks for language, readability, captioning, and assistive access", "make digital resources usable for more learners"),
      solutionTheme("platform-implementation-health-score", "Platform Implementation Health Score", "adoption, training, support, and usage signals for rollout teams", "identify schools that need help before usage drops"),
      solutionTheme("ai-content-safety-gateway", "AI Content Safety Gateway", "review workflows for generated learning content and assessment items", "scale AI support while preserving pedagogical quality"),
      solutionTheme("interoperability-connector-pack", "Interoperability Connector Pack", "secure integration patterns for LMS, SIS, identity, and reporting systems", "reduce implementation friction across institutions"),
    ],
    themes: [
      challengeTheme("ai-content-curriculum-alignment", "AI Content Curriculum Alignment", "AI-generated content alignment with national curriculum standards", "scale content production without losing quality control"),
      challengeTheme("student-data-minimization", "Student Data Minimization", "student data minimization and consent evidence", "meet privacy expectations while supporting analytics"),
      challengeTheme("platform-adoption-dropoff", "Platform Adoption Drop-Off", "teacher and student adoption drop-off after launch", "identify friction before platforms become shelfware"),
      challengeTheme("learning-impact-proof", "Learning Impact Proof", "credible evidence of learning impact", "show value beyond usage metrics"),
      challengeTheme("accessibility-for-digital-content", "Accessibility for Digital Content", "accessibility checks for digital lessons and assessments", "serve students with different needs consistently"),
      challengeTheme("lms-sis-integration", "LMS and SIS Integration", "integration across learning and student information systems", "reduce duplicate entry and fragmented reporting"),
      challengeTheme("arabic-language-ai-quality", "Arabic Language AI Quality", "Arabic language quality in AI-supported tools", "make automated support reliable for bilingual learners"),
      challengeTheme("teacher-training-at-rollout", "Teacher Training at Rollout", "teacher readiness during technology rollout", "turn platform launch into sustained instructional use"),
    ],
  },
  {
    challengeProblemLead:
      "Education foundations and NGOs need credible impact measurement, partner coordination, and long-term learner outcome tracking.",
    challengeTargetCount: 27,
    companySlugs: ["mbrf", "khda", "zayed-university"],
    contexts: [
      challengeContext("scholarship-programs", "Scholarship Programs", "scholarship selection, mentoring, and completion pathways", "program directors"),
      challengeContext("literacy-initiatives", "Literacy Initiatives", "reading, publishing, and community learning programs", "impact managers"),
      challengeContext("youth-skills-programs", "Youth Skills Programs", "future-skills bootcamps and volunteer learning initiatives", "partnership leads"),
      challengeContext("multi-partner-grants", "Multi-Partner Grants", "foundation grants delivered with schools, universities, and NGOs", "grant committees"),
    ],
    matchedChallengeTargetCount: 14,
    operatorLabel: "Foundation program and impact teams",
    sectorSlug: "foundations-ngos",
    solutionCompanySlugs: ["mbrf", "zayed-university", "alef-education"],
    solutionTargetCount: 6,
    solutionThemes: [
      solutionTheme("longitudinal-impact-tracker", "Longitudinal Impact Tracker", "participant outcome tracking across education, employment, and community milestones", "show long-term value of education programs"),
      solutionTheme("grant-partner-coordination-hub", "Grant Partner Coordination Hub", "shared milestones, reporting templates, and evidence folders for partners", "reduce fragmented reporting across grantees"),
      solutionTheme("scholarship-success-compass", "Scholarship Success Compass", "selection, mentoring, risk signals, and completion support in one workflow", "increase scholarship completion and wellbeing"),
      solutionTheme("literacy-program-evidence-kit", "Literacy Program Evidence Kit", "reading progress, attendance, facilitator notes, and community feedback", "measure literacy impact beyond event counts"),
      solutionTheme("volunteer-learning-marketplace", "Volunteer Learning Marketplace", "trusted matching for mentors, schools, students, and program needs", "increase program reach without losing quality control"),
      solutionTheme("social-impact-cost-model", "Social Impact Cost Model", "cost-per-outcome, reach, equity, and sustainability analysis", "prioritize programs with durable learner impact"),
    ],
    themes: [
      challengeTheme("longitudinal-program-impact", "Longitudinal Program Impact", "long-term outcomes after education programs", "prove sustained impact years after participation"),
      challengeTheme("scholarship-risk-monitoring", "Scholarship Risk Monitoring", "scholarship student risk and mentoring needs", "support scholars before completion is threatened"),
      challengeTheme("grant-reporting-standardization", "Grant Reporting Standardization", "standardized evidence across partners and grantees", "compare impact without forcing one-size-fits-all delivery"),
      challengeTheme("community-literacy-measurement", "Community Literacy Measurement", "community literacy progress and engagement evidence", "understand which interventions improve reading confidence"),
      challengeTheme("youth-skills-pathways", "Youth Skills Pathways", "youth skills progression from workshop to opportunity", "connect learning programs to real pathways"),
      challengeTheme("volunteer-mentor-quality", "Volunteer Mentor Quality", "mentor matching, training, and learner safeguarding", "scale volunteer support responsibly"),
      challengeTheme("ngo-school-partner-alignment", "NGO and School Partner Alignment", "coordination between NGOs, schools, and sponsors", "reduce duplicated outreach and missed learner needs"),
      challengeTheme("impact-cost-effectiveness", "Impact Cost Effectiveness", "cost effectiveness of education initiatives", "allocate philanthropic resources toward durable outcomes"),
    ],
  },
];

function createDemoSectors(): PublicSectorRecord[] {
  return sectorSeeds.map((sector) => ({
    description: sector.description,
    displayOrder: sector.displayOrder,
    iconKey: sector.iconKey,
    id: sector.slug,
    name: sector.name,
    slug: sector.slug,
  }));
}

function findSectorName(slug: string) {
  return sectorSeeds.find((sector) => sector.slug === slug)?.name ?? slug;
}

function createDemoCompanies(): DemoCompanySeed[] {
  return companySeeds.map((company) => ({ ...company }));
}

function createDemoChallenges(
  companiesBySlug: Map<string, DemoCompanySeed>,
): DemoChallengeSeed[] {
  let globalIndex = 0;

  return sectorDefinitions.flatMap((definition, sectorIndex) => {
    const sectorName = findSectorName(definition.sectorSlug);
    const challenges: DemoChallengeSeed[] = [];

    for (let index = 0; index < definition.challengeTargetCount; index += 1) {
      const theme = definition.themes[index % definition.themes.length]!;
      const context =
        definition.contexts[Math.floor(index / definition.themes.length) % definition.contexts.length]!;
      const companySlug = definition.companySlugs[index % definition.companySlugs.length]!;
      const company = companiesBySlug.get(companySlug)!;
      const anonymityMode: PublicChallengeRecord["anonymityMode"] =
        (index + sectorIndex) % 11 === 0 ? "anonymous" : "named";
      const title = `${theme.title} for ${context.label}`;
      const slug = `${theme.slug}-${context.slug}`;

      challenges.push({
        anonymityMode,
        companyLogoPath: anonymityMode === "anonymous" ? null : company.logoPath,
        companyName: anonymityMode === "anonymous" ? "Anonymous" : company.name,
        companySlug: anonymityMode === "anonymous" ? null : company.slug,
        desiredOutcome: `Deliver ${theme.goal} with baseline measurement, intervention routing, privacy controls, and quarterly review evidence that leaders can compare across institutions.`,
        geographyLabel: company.city ? `${company.city}, UAE` : "UAE",
        id: `demo-challenge-${definition.sectorSlug}-${index + 1}`,
        problemStatement: `${definition.challengeProblemLead} Teams need a practical way to manage ${theme.focus} in ${context.detail}, with evidence that can support ${context.stakeholder} decisions without adding manual reporting burden.`,
        publishedAt: atOffset(globalIndex % 52, (globalIndex * 3) % 24),
        sectorId: definition.sectorSlug,
        sectorName,
        sectorSlug: definition.sectorSlug,
        slug,
        status: "published",
        summary: `${definition.operatorLabel} need better visibility into ${theme.focus} for ${context.label.toLowerCase()} so they can ${theme.goal}.`,
        title,
      });

      globalIndex += 1;
    }

    return challenges;
  });
}

function createDemoSolutions(
  companiesBySlug: Map<string, DemoCompanySeed>,
): DemoSolutionSeed[] {
  let globalIndex = 0;

  return sectorDefinitions.flatMap((definition, sectorIndex) => {
    const sectorName = findSectorName(definition.sectorSlug);
    const solutions: DemoSolutionSeed[] = [];

    for (let index = 0; index < definition.solutionTargetCount; index += 1) {
      const theme = definition.solutionThemes[index % definition.solutionThemes.length]!;
      const companySlug =
        definition.solutionCompanySlugs[index % definition.solutionCompanySlugs.length]!;
      const company = companiesBySlug.get(companySlug)!;
      const accessModel = accessModels[(globalIndex + sectorIndex) % accessModels.length]!;

      solutions.push({
        accessModel,
        companyId: company.id,
        companyLogoPath: company.logoPath,
        companyName: company.name,
        companySlug: company.slug,
        coverageLabel: findSectorName(definition.sectorSlug),
        id: `demo-solution-${definition.sectorSlug}-${index + 1}`,
        offeringDescription: `${company.name} provides ${theme.capability}. The operating model includes discovery workshops, public-safe data mapping, role-based access, adoption coaching, and a leadership scorecard so teams can ${theme.benefit}.`,
        publishedAt: atOffset((globalIndex % 40) + 1, (globalIndex * 5) % 24),
        sectorId: definition.sectorSlug,
        sectorName,
        sectorSlug: definition.sectorSlug,
        slug: theme.slug,
        status: "published",
        summary: `${theme.capability[0]?.toUpperCase() ?? ""}${theme.capability.slice(1)} to ${theme.benefit}.`,
        title: theme.title,
        voteCount: 18 + ((globalIndex * 7) % 43),
      });

      globalIndex += 1;
    }

    return solutions;
  });
}

function createDemoLinks(
  challenges: DemoChallengeSeed[],
  solutions: DemoSolutionSeed[],
): PublicChallengeSolutionLinkRecord[] {
  const links: PublicChallengeSolutionLinkRecord[] = [];

  sectorDefinitions.forEach((definition) => {
    const sectorChallenges = challenges.filter(
      (challenge) => challenge.sectorSlug === definition.sectorSlug,
    );
    const sectorSolutions = solutions.filter(
      (solution) => solution.sectorSlug === definition.sectorSlug,
    );
    const matchedChallenges = sectorChallenges.slice(0, definition.matchedChallengeTargetCount);

    matchedChallenges.forEach((challenge, index) => {
      const solution = sectorSolutions[index % sectorSolutions.length]!;

      links.push({
        challengeId: challenge.id,
        createdAt: solution.publishedAt,
        id: `demo-link-${links.length + 1}`,
        solutionId: solution.id,
      });
    });
  });

  return links;
}

function createDemoSignals(
  challenges: PublicChallengeRecord[],
  solutions: PublicSolutionRecord[],
  companies: PublicCompanyProfileRecord[],
): PublicActivitySignalRecord[] {
  const joinedSignals = companies.slice(0, 4).map((company, index) => ({
    actorLabel: "Platform",
    eventName: "company_joined",
    id: `demo-signal-company-${index + 1}`,
    occurredAt: atOffset(index + 1, index * 2),
    resourceKind: "company_profile",
    resourceLabel: company.name,
    route: `/institutions/${company.slug}`,
    sectorName: company.sectorFocus ?? null,
  }));
  const challengeSignals = challenges
    .slice()
    .sort((left, right) => (right.publishedAt ?? "").localeCompare(left.publishedAt ?? ""))
    .slice(0, 9)
    .map((challenge, index) => ({
      actorLabel: challenge.companyName,
      eventName: "challenge_published",
      id: `demo-signal-challenge-${index + 1}`,
      occurredAt: challenge.publishedAt ?? atOffset(30),
      resourceKind: "challenge",
      resourceLabel: challenge.title,
      route: `/challenges/${challenge.slug}`,
      sectorName: challenge.sectorName,
    }));
  const solutionSignals = solutions
    .slice()
    .sort((left, right) => right.publishedAt.localeCompare(left.publishedAt))
    .slice(0, 7)
    .map((solution, index) => ({
      actorLabel: solution.companyName,
      eventName: "solution_published",
      id: `demo-signal-solution-${index + 1}`,
      occurredAt: solution.publishedAt,
      resourceKind: "solution",
      resourceLabel: solution.title,
      route: `/solutions/${solution.slug}`,
      sectorName: solution.sectorName,
    }));
  const aiSignals: PublicActivitySignalRecord[] = [
    {
      actorLabel: "TANSEQ AI",
      eventName: "ai_discovery",
      id: "demo-signal-ai-1",
      occurredAt: atOffset(1, 2),
      resourceKind: "platform",
      resourceLabel: "First-Year Retention Pattern Scan",
      route: "/ai",
      sectorName: "Universities & HE",
    },
    {
      actorLabel: "TANSEQ AI",
      eventName: "ai_discovery",
      id: "demo-signal-ai-2",
      occurredAt: atOffset(2, 3),
      resourceKind: "platform",
      resourceLabel: "Curriculum Alignment Discovery",
      route: "/ai",
      sectorName: "Ministry of Education",
    },
    {
      actorLabel: "TANSEQ AI",
      eventName: "ai_discovery",
      id: "demo-signal-ai-3",
      occurredAt: atOffset(3, 1),
      resourceKind: "platform",
      resourceLabel: "Public School Attendance Cross-Sector Scan",
      route: "/ai",
      sectorName: "Public Schools (K-12)",
    },
  ];

  return [...challengeSignals, ...solutionSignals, ...joinedSignals, ...aiSignals]
    .sort((left, right) => right.occurredAt.localeCompare(left.occurredAt))
    .slice(0, 18);
}

function buildDemoSnapshot(): DemoSnapshot {
  const sectors = createDemoSectors();
  const demoCompanies = createDemoCompanies();
  const companiesBySlug = new Map(demoCompanies.map((company) => [company.slug, company]));
  const demoChallenges = createDemoChallenges(companiesBySlug);
  const demoSolutions = createDemoSolutions(companiesBySlug);
  const challengeLinks = createDemoLinks(demoChallenges, demoSolutions);
  const challengeLinkCounts = new Map<string, number>();
  const solutionLinkCounts = new Map<string, number>();

  challengeLinks.forEach((link) => {
    challengeLinkCounts.set(link.challengeId, (challengeLinkCounts.get(link.challengeId) ?? 0) + 1);
    solutionLinkCounts.set(link.solutionId, (solutionLinkCounts.get(link.solutionId) ?? 0) + 1);
  });

  const challenges = demoChallenges.map((challenge) => ({
    ...challenge,
    linkedSolutionCount: challengeLinkCounts.get(challenge.id) ?? 0,
  }));
  const solutions = demoSolutions.map((solution) => ({
    ...solution,
    linkedChallengeCount: solutionLinkCounts.get(solution.id) ?? 0,
  }));
  const companyCounts = new Map<
    string,
    {
      publishedChallengeCount: number;
      publishedSolutionCount: number;
    }
  >();

  demoCompanies.forEach((company) => {
    companyCounts.set(company.id, {
      publishedChallengeCount: 0,
      publishedSolutionCount: 0,
    });
  });

  challenges.forEach((challenge) => {
    if (!challenge.companySlug) {
      return;
    }

    const company = companiesBySlug.get(challenge.companySlug);
    const counts = company ? companyCounts.get(company.id) : null;

    if (counts) {
      counts.publishedChallengeCount += 1;
    }
  });
  solutions.forEach((solution) => {
    const counts = companyCounts.get(solution.companyId);

    if (counts) {
      counts.publishedSolutionCount += 1;
    }
  });

  const companies = demoCompanies.map((company) => {
    const counts = companyCounts.get(company.id) ?? {
      publishedChallengeCount: 0,
      publishedSolutionCount: 0,
    };

    return {
      ...company,
      publishedChallengeCount: counts.publishedChallengeCount,
      publishedSolutionCount: counts.publishedSolutionCount,
    };
  });
  const sectorActivity = sectors
    .map((sector) => {
      const sectorChallenges = challenges.filter((challenge) => challenge.sectorSlug === sector.slug);
      const sectorSolutions = solutions.filter((solution) => solution.sectorSlug === sector.slug);
      const timestamps = [
        ...sectorChallenges.map((challenge) => challenge.publishedAt),
        ...sectorSolutions.map((solution) => solution.publishedAt),
      ].filter(Boolean) as string[];

      return {
        latestPublicationAt: timestamps.sort((left, right) => right.localeCompare(left))[0] ?? null,
        publishedChallengeCount: sectorChallenges.length,
        publishedSolutionCount: sectorSolutions.length,
        sectorId: sector.id,
        sectorName: sector.name,
        sectorSlug: sector.slug,
      } satisfies PublicSectorActivityRecord;
    })
    .filter((row) => row.publishedChallengeCount > 0 || row.publishedSolutionCount > 0)
    .sort((left, right) => {
      const countDelta =
        right.publishedChallengeCount +
        right.publishedSolutionCount -
        (left.publishedChallengeCount + left.publishedSolutionCount);

      return countDelta !== 0 ? countDelta : left.sectorName.localeCompare(right.sectorName);
    });
  const signals = createDemoSignals(challenges, solutions, companies);
  const metrics = {
    latestActivityAt:
      signals
        .map((signal) => signal.occurredAt)
        .sort((left, right) => right.localeCompare(left))[0] ?? null,
    publicCompanyCount: companies.length,
    publicSignalCount: signals.length,
    publishedChallengeCount: challenges.length,
    publishedSolutionCount: solutions.length,
    visibleSectorCount: sectors.length,
  } satisfies PublicPlatformMetricsRecord;

  return {
    challengeLinks,
    challenges,
    companies,
    metrics,
    sectorActivity,
    sectors,
    signals,
    solutions,
  };
}

let cachedSnapshot: DemoSnapshot | null = null;

export function createPublicDemoSnapshot(): DemoSnapshot {
  if (cachedSnapshot) {
    return cachedSnapshot;
  }

  cachedSnapshot = buildDemoSnapshot();
  return cachedSnapshot;
}

export function getDemoChallengeBySlug(slug: string) {
  return createPublicDemoSnapshot().challenges.find((challenge) => challenge.slug === slug) ?? null;
}

export function getDemoSolutionBySlug(slug: string) {
  return createPublicDemoSnapshot().solutions.find((solution) => solution.slug === slug) ?? null;
}

export function getDemoInstitutionBySlug(slug: string) {
  return createPublicDemoSnapshot().companies.find((company) => company.slug === slug) ?? null;
}

export function getDemoInstitutionInitials(name: string) {
  return initials(name);
}
