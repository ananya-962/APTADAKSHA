export const site = {
  name: "APTADAKSHA",
  tagline: "The file, followed through.",
  founder: "Aravind Sharma",
  role: "Founder & Director",
  email: "aptadaksha@gmail.com",
  phone: "+91 98765 43210",
  response: "24–48 hours for a confidential consultation",
  disclaimer:
    "Timelines and outcomes depend on the authority, the file, and the facts of the matter. APTADAKSHA coordinates and advises. It does not guarantee an approval, a hearing date, or a commercial result.",
}

export const ticker = [
  "Government liaisoning",
  "Institutional coordination",
  "Organisational support",
  "Regulatory follow-up",
  "Appointment coordination",
  "Judicial process support",
  "Stakeholder governance",
  "Execution tracking",
]

export const nav: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All services", href: "/services" },
      { label: "Government liaisoning", href: "/government-liaisoning" },
      { label: "Legal support", href: "/legal-support" },
      { label: "Enforcement agencies", href: "/enforcement-agencies" },
      { label: "Wealth management", href: "/wealth-management" },
      { label: "Family offices", href: "/family-offices" },
      { label: "Organisational support", href: "/organisational-support" },
      { label: "Single window clearance", href: "/services/single-window-clearance" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Process", href: "/process" },
  { label: "Insights", href: "/updates" },
]

export const services = [
  {
    slug: "government-liaisoning",
    title: "Government liaisoning",
    kicker: "Practice",
    summary:
      "Department-level coordination for projects that have to move through more than one office, file, or level of government.",
    home: "Department coordination, official meetings, and follow-up across the offices that actually hold the file.",
    offerings: [
      {
        title: "Department coordination",
        text: "A single running brief for the offices, counterparts, and documents a matter depends on.",
        items: [
          "Mapping the offices that must act",
          "File status and pending queries",
          "Written and in-person follow-up",
          "A record of what was asked and answered",
        ],
      },
      {
        title: "Meetings and representation",
        text: "Support for appointments that are appropriate to the stage of the project, with a clear brief before and after.",
        items: [
          "Appointment requests and scheduling",
          "Briefing notes for the meeting",
          "Attendance with the client’s team",
          "Action lists after the meeting",
        ],
      },
      {
        title: "Regulatory follow-up",
        text: "Tracking queries, deficiencies, and resubmissions so a file does not stall between desks.",
        items: [
          "Deficiency tracking",
          "Resubmission checklists",
          "Cross-department dependencies",
          "Escalation only when the file justifies it",
        ],
      },
    ],
  },
  {
    slug: "legal-support",
    title: "Legal and judicial support",
    kicker: "Practice",
    summary:
      "Process coordination alongside instructed counsel. APTADAKSHA does not replace an advocate, and it does not conduct litigation in its own name.",
    home: "Hearing logistics, document flow, and status tracking while counsel remains responsible for the legal advice.",
    offerings: [
      {
        title: "Matter coordination",
        text: "A shared view of dates, filings, and open document requests for the client and their counsel.",
        items: [
          "Hearing and filing calendars",
          "Document collection from the client",
          "Status notes after each listing",
          "One point of contact for the client team",
        ],
      },
      {
        title: "Counsel coordination",
        text: "Practical support so instructed advocates spend their time on the legal work, not on chasing papers.",
        items: [
          "Briefing packs",
          "Meeting coordination",
          "Exchange of drafts and annexures",
          "Follow-up on directions of the forum",
        ],
      },
      {
        title: "Regulatory legal interface",
        text: "Where a legal issue also sits with a department, the liaison and the legal tracks stay aligned.",
        items: [
          "Parallel tracking of the department file",
          "Consistency between submissions",
          "Record of official communications",
          "Handover notes for new counsel if needed",
        ],
      },
    ],
  },
  {
    slug: "enforcement-agencies",
    title: "Enforcement agencies",
    kicker: "Practice",
    summary:
      "Support for lawful, documented communication when a business must respond to an enforcement or investigative authority. The work is procedural. It is not a promise of outcome.",
    home: "Help preparing a clear factual record and keeping communication orderly when an authority has asked for it.",
    offerings: [
      {
        title: "Response preparation",
        text: "Organising facts, documents, and timelines so counsel and the client answer what was actually asked.",
        items: [
          "Document indexes",
          "Chronologies",
          "Drafting support under counsel’s direction",
          "Version control on submissions",
        ],
      },
      {
        title: "Communication logistics",
        text: "Scheduling, acknowledgements, and a record of what was filed, when, and with whom.",
        items: [
          "Filing checklists",
          "Acknowledgement tracking",
          "Internal briefing for leadership",
          "Confidential handling of the papers",
        ],
      },
      {
        title: "Coordination with advisers",
        text: "Keeping legal, compliance, and operating teams on the same set of facts.",
        items: [
          "Single information request list",
          "Meeting notes",
          "Open-item registers",
          "Handover when the matter changes stage",
        ],
      },
    ],
  },
  {
    slug: "wealth-management",
    title: "Wealth coordination",
    kicker: "Practice",
    summary:
      "Coordination for clients who already work with bankers, advisers, and counsel. APTADAKSHA does not hold client money, recommend securities, or act as an investment adviser.",
    home: "A coordination layer between the family, their advisers, and the institutions they already use.",
    offerings: [
      {
        title: "Adviser coordination",
        text: "One brief that legal, tax, and banking advisers can work from, without APTADAKSHA giving the regulated advice itself.",
        items: [
          "Meeting calendars across advisers",
          "Information requests consolidated",
          "Decision logs",
          "Follow-up on open actions",
        ],
      },
      {
        title: "Institutional paperwork",
        text: "Support gathering the documents an institution has asked for, in the form it asked for.",
        items: [
          "Document checklists",
          "Status of each request",
          "Secure handover to the institution’s process",
          "Record of what was submitted",
        ],
      },
      {
        title: "Reporting to the principal",
        text: "Short written updates so the client can see movement without sitting in every meeting.",
        items: [
          "Periodic status notes",
          "Issue flags",
          "Who owns the next step",
          "Archive of prior updates",
        ],
      },
    ],
  },
  {
    slug: "family-offices",
    title: "Family offices",
    kicker: "Practice",
    summary:
      "Governance and coordination support for families who need a steady way to brief advisers, record decisions, and deal with institutions.",
    home: "Operating rhythm, decision records, and liaison support for families and the offices that serve them.",
    offerings: [
      {
        title: "Family governance support",
        text: "Practical structure around meetings and decisions. Legal documents remain the work of counsel.",
        items: [
          "Meeting cadence",
          "Agenda and minute support",
          "Decision registers",
          "Role clarity between family and staff",
        ],
      },
      {
        title: "Institutional liaison",
        text: "A consistent counterpart for banks, counsel, and public offices the family already deals with.",
        items: [
          "Named point of contact",
          "Briefing notes",
          "Follow-up after each interaction",
          "Confidential document handling",
        ],
      },
      {
        title: "Succession logistics",
        text: "Project management around a transition plan that counsel and the family have already framed.",
        items: [
          "Workplan against the counsel’s advice",
          "Information gathering",
          "Stakeholder map",
          "Progress reporting",
        ],
      },
    ],
  },
  {
    slug: "organisational-support",
    title: "Organisational support",
    kicker: "Practice",
    summary:
      "Help standing up the internal machinery a complex project needs: who decides, who follows up, and how the record is kept. This is operating support, not capital raising.",
    home: "Coordination offices, decision rights, and document discipline for teams running multi-agency work.",
    offerings: [
      {
        title: "Coordination office",
        text: "A light project office for matters that cross departments, advisers, and internal teams.",
        items: [
          "Stakeholder map",
          "Weekly open-item review",
          "Single tracker for files and queries",
          "Escalation path inside the client",
        ],
      },
      {
        title: "Governance rhythm",
        text: "Meetings and papers that let leadership see status without reconstructing it from inboxes.",
        items: [
          "Decision rights",
          "Standard status format",
          "Pre-reads for internal reviews",
          "Record of instructions given",
        ],
      },
      {
        title: "Handover and continuity",
        text: "So a change of staff or adviser does not reset the file.",
        items: [
          "Living brief",
          "Document index",
          "Contact map",
          "Handover note at each stage",
        ],
      },
    ],
  },
]

export const capabilities = [
  { title: "Institutional coordination", text: "One brief across the offices and advisers a matter actually depends on." },
  { title: "Government liaisoning", text: "Follow-up that stays attached to the file, the query, and the next desk." },
  { title: "Regulatory tracking", text: "Deficiencies, resubmissions, and dependencies recorded in one place." },
  { title: "Organisational support", text: "An internal rhythm for decisions, papers, and handover." },
  { title: "Judicial coordination", text: "Dates, documents, and status, with counsel responsible for the law." },
  { title: "Confidential handling", text: "A small team, a written record, and a clear limit on who sees the papers." },
]

export const steps = [
  { n: "01", title: "Briefing", text: "We hear the project, the approvals in play, and what has already been tried." },
  { n: "02", title: "Scope check", text: "If the matter is outside our work, we say so before any engagement is discussed." },
  { n: "03", title: "Workplan", text: "Offices, documents, owners, and the first milestones are written down." },
  { n: "04", title: "Coordination", text: "Follow-up, meetings, and document flow run against that workplan." },
  { n: "05", title: "Reporting", text: "You receive a short status of what moved, what stalled, and what is next." },
]

export const industries = [
  { title: "Infrastructure", text: "Corridors, utilities, and civic projects with several sanctioning offices." },
  { title: "Real estate", text: "Permissions, occupancy, and the sequence of local and state clearances." },
  { title: "Manufacturing", text: "Factory, environment, and operating permissions around a plant or expansion." },
  { title: "Energy", text: "Coordination across the agencies that sit on a generation or network project." },
  { title: "Logistics", text: "Nodes, warehousing, and the permits that sit around a corridor." },
  { title: "Pharma and food", text: "Licensing tracks that run in parallel and fall out of step easily." },
  { title: "Hospitality", text: "Local permissions and operating licences for a property opening or expansion." },
  { title: "Technology and data", text: "Siting, utilities, and the institutional conversations around a campus." },
  { title: "MSME", text: "A proportionate brief for firms that cannot staff a full liaison desk." },
  { title: "Public and institutional", text: "Support for organisations that must themselves coordinate with other public bodies." },
]

export const execution = [
  { title: "Infrastructure facilitation", text: "Land, utilities, and clearances tracked as one programme rather than separate errands." },
  { title: "Organisational support", text: "The client’s own team gets a cadence, a tracker, and a handover standard." },
  { title: "Judicial process support", text: "Listings, papers, and client updates coordinated with instructed counsel." },
  { title: "Real estate approvals", text: "Building permissions and completion steps kept in sequence." },
  { title: "Industrial permissions", text: "Environment, factory, and local licences with their dependencies visible." },
  { title: "Multi-department files", text: "When one approval waits on another, the waiting is written down and chased." },
]

export const faqs = [
  {
    q: "What does an engagement actually include?",
    a: "A written scope, a named coordinator, a tracker for open items, and periodic status. Meetings and document work sit inside that scope. Legal advice, if needed, comes from counsel you instruct.",
  },
  {
    q: "Do you guarantee an approval or a meeting?",
    a: "No. We prepare the file, follow it, and tell you where it stands. The decision remains with the authority or forum concerned.",
  },
  {
    q: "What if the project is not a fit?",
    a: "We say so at the first briefing. A matter we cannot staff, or that sits outside this practice, is declined before an engagement starts.",
  },
  {
    q: "Who sees the papers?",
    a: "The people named in the engagement. Inquiry details sent from the contact page are composed in your own email app and go only to the address published on this site.",
  },
  {
    q: "Can you act as our advocate or investment adviser?",
    a: "No. Court representation and regulated investment advice stay with the professionals entitled to give them. We coordinate around that work.",
  },
  {
    q: "Where do you work?",
    a: "The practice is built for matters in India. Office cities will be published here once confirmed. Early conversations can happen by call or video.",
  },
]

export const inquiryTypes = [
  "Government liaisoning",
  "Regulatory follow-up",
  "Organisational support",
  "Legal coordination",
  "Enforcement coordination",
  "Wealth coordination",
  "Family office",
  "Other",
]

export const sectors = [
  "Infrastructure",
  "Real estate",
  "Manufacturing",
  "Energy",
  "Mining",
  "Hospitality",
  "Logistics",
  "Pharma",
  "Food processing",
  "Technology",
  "MSME",
  "Other",
]

export const scales = [
  "₹50 lakh",
  "₹50 lakh–1 crore",
  "₹1–10 crore",
  "₹10–50 crore",
  "₹50–100 crore",
  "₹100 crore and above",
  "Prefer not to say",
]
