// Every word on the site lives here. Edit this file to change the text.

export const person = {
  name: 'Tanya Gupta',
  tagline: 'Public policy for technology that hasn’t settled yet.',
  email: 'tanya.gupta010599@gmail.com',
  // Paste a full profile URL here and a LinkedIn link appears in the contact section.
  linkedin: '',
}

export const nav = [
  { label: 'Focus', href: '#focus' },
  { label: 'Experience', href: '#experience' },
  { label: 'Amoli Trust', href: '#amoli' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
]

export const about =
  'I trained as an engineer, then went to policy school. Now I work on the questions in between: who is liable when an AI agent makes a payment, how banks stay secure once quantum computers arrive, and what a country gives up when it doesn’t control its own infrastructure.'

export type DrawingName = 'lattice' | 'handoff' | 'wallet' | 'route' | 'copies' | 'orbit'
export type Tone = 'bottle' | 'mist' | 'baby'

export const focus: { title: string; text: string; drawing: DrawingName; tone: Tone }[] = [
  {
    title: 'Quantum-safe systems',
    text: 'Designing an IT-led consortium to address the threat quantum computing poses to encryption in banking and payments.',
    drawing: 'lattice',
    tone: 'bottle',
  },
  {
    title: 'Agentic AI payments',
    text: 'Comparing how regulators treat payments made by AI agents, and where liability and authentication fall through.',
    drawing: 'handoff',
    tone: 'mist',
  },
  {
    title: 'Prepaid payments',
    text: 'Briefs and representations on RBI’s 2026 Draft Master Direction, with compliance changes flagged for wallet providers.',
    drawing: 'wallet',
    tone: 'baby',
  },
  {
    title: 'Gig and platform work',
    text: 'State and national rules for platform workers, read against Seattle’s minimum pay regulation and the risks of algorithmic management.',
    drawing: 'route',
    tone: 'mist',
  },
  {
    title: 'Copyright and generative AI',
    text: 'Contributed to a white paper for DPIIT, Government of India, on how copyright applies to generative AI.',
    drawing: 'copies',
    tone: 'bottle',
  },
  {
    title: 'Space and strategic autonomy',
    text: 'How control over critical infrastructure, from space communication to regional networks, shapes a country’s choices.',
    drawing: 'orbit',
    tone: 'baby',
  },
]

export const experience = [
  {
    org: 'Nasscom',
    role: 'Capstone Researcher',
    dates: 'Jul 2026 – Present',
    points: [
      'Designing an IT-led consortium for quantum-safe systems, addressing the threat to current encryption in banking and payments.',
    ],
  },
  {
    org: 'Nasscom',
    role: 'Public Policy Intern',
    dates: 'May – Jul 2026',
    points: [
      'Spoke with stakeholders and prepared strategic briefs and representations on RBI’s Draft Master Direction on Prepaid Payment Instruments (2026).',
      'Compared regulation of agentic AI payment solutions and identified liability and authentication gaps affecting payment firms.',
      'Visualised survey findings on the operational challenges of businesses in Special Economic Zones for the Ministry of Commerce.',
      'Contributed to two white papers: consolidating regulatory instruments under the Information Technology Act 2000 for MeitY, and copyright and generative AI for DPIIT.',
      'Researched state and national regulation of gig and platform work, including a comparison with Seattle’s minimum pay rules.',
    ],
  },
  {
    org: 'Borders & Beyond',
    role: 'Research Intern',
    dates: 'Oct 2025 – Feb 2026',
    points: [
      'Built a research portfolio on emerging technology and global security, covering space communication, regional development, neighbourhood relations and technology diplomacy.',
      'Analysed how control over critical infrastructure affects strategic autonomy.',
    ],
  },
  {
    org: 'DMEO, NITI Aayog',
    role: 'Research Intern',
    dates: 'Dec 2021 – Apr 2022',
    points: [
      'Drafted the introduction to the National Evaluation Policy Framework, with qualitative and comparative analysis of existing frameworks.',
      'Recommended gender-equity standards for evaluation policy.',
      'Researched Industrial Training Institutes in India and generated recommendations for skill development policy.',
    ],
  },
  {
    org: 'Innovation Cell, AICTE, Ministry of Education',
    role: 'Intern',
    dates: 'Sep 2019 – Jun 2021',
    points: [
      'Optimised the use of INR 10 lakh in Ministry funding to establish Akshar Bionics, a start-up using robotics for the inclusion of people with speech and hearing impairments.',
      'Developed idea validation, planned device testing and identified gaps in the policy cycle.',
    ],
  },
]

export const amoli = {
  title: 'Amoli Trust',
  text: 'In 2018 I co-founded Amoli, a youth-run organisation working to prevent child sexual abuse. I helped lead it for seven years.',
  figure: '21,000+',
  figureLabel: 'children reached',
  facts: [
    { value: '70+', label: 'schools' },
    { value: '100+', label: 'personal safety sessions' },
    { value: '500+', label: 'volunteers' },
    { value: '₹2,00,000+', label: 'raised through crowdfunding' },
  ],
}

export const rooms = [
  {
    photo: 'agentic-ai-confluence',
    title: 'Agentic AI Confluence 2026',
    role: 'Rapporteur, Nasscom',
    text: 'Coordinated closed-door roundtables on the right of erasure under the DPDP Act, monetising AI productivity, and quantum sovereignty, then distilled them into policy takeaways for the summit.',
  },
  {
    photo: 'ai-impact-pre-summit',
    title: 'AI Impact Summit 2026, official pre-summit event',
    role: 'Rapporteur, with IndiaAI, Factly and Meta',
    text: 'Moderated a breakout on shared compute and model infrastructure for social good.',
  },
  {
    photo: 'technology-dialogue',
    title: 'Technology Dialogue 2026',
    role: 'Liaison Officer',
    text: 'Hosted by the Office of the Principal Scientific Adviser.',
  },
]

export const campus = [
  {
    title: 'Vice President, Enactus BVCOE',
    dates: '2019 – 2020',
    text: 'Ran operations for Project Aarogya, which raised the household income of 28 women by 60%, and managed partnerships with KPMG. Started Project Aranyani, which trained 12 farmers in hydroponics.',
  },
  {
    title: 'Academic Secretary, Kautilya School of Public Policy',
    dates: '2025',
    text: '',
  },
]

export const writing = [
  {
    title: 'Paradox of Digital Literacy and Cybercrime in the Education Sector',
    where: 'SSRN, 2025',
    href: 'https://dx.doi.org/10.2139/ssrn.6959038',
  },
  {
    title: 'French Cafe Meets Delhi Chai: Recipe from Paris to Delhi for Democratic AI',
    where: 'Kautilya School of Public Policy, 2025',
    href: '',
  },
  {
    title: 'Cosmic Algorithms: Role of AI Technology in India’s Space Warfare',
    where: 'Borders & Beyond, 2025',
    href: '',
  },
]

export const honours = [
  { year: '2026', title: 'Debate Competition', detail: 'Role of the CISO, technical vs policy-oriented. IDRBT, Hyderabad' },
  { year: '2020', title: 'Hardware Productathon, e-Summit', detail: 'Smart City. IIT Roorkee' },
  { year: '2019', title: 'Hult Prize', detail: 'Maharaja Agrasen Institute of Technology, Delhi' },
  { year: '2018', title: 'Smart India Hackathon', detail: 'Robotics & Drone. IIT Kanpur' },
]

export const education = [
  { title: 'Master’s in Public Policy', where: 'Kautilya School of Public Policy, Hyderabad', dates: '2025 – 2027', grade: '9.23 CGPA' },
  { title: 'Bachelor’s in Technology', where: 'Bharati Vidyapeeth’s College of Engineering, GGSIPU', dates: '2017 – 2021', grade: '8.55 CGPA' },
  { title: 'Class XII and X', where: 'Loreto Convent School, New Delhi', dates: '2015 – 2017', grade: '93% and 10 CGPA' },
]

export const skills = [
  { label: 'Policy', items: 'Global policy and regulatory analysis, policy brief writing, qualitative and quantitative research, stakeholder management' },
  { label: 'Technical', items: 'OSINT, Alteryx, Tableau, Atlas.ti, MATLAB, Microsoft Office, R, Python, C++, HTML' },
]
