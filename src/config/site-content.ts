import { brand } from "@/config/brand";
import type { IconName } from "@/components/ui/Icon";

// All landing-page copy and illustrative sample data (specs/01 §7, §9).
// Every product statement must match specs/06.

const name = brand.name;

export const PREVIEW_CAPTION = "Illustrative preview · sample data";
/** Hero screenshots are the real app, so they are not "illustrative". */
export const SCREENSHOT_CAPTION =
  "Real StayPookie screens, shown with test data. Resident names are hidden.";
const ONLINE_RENT =
  "Online rent payment is coming soon. Today, managers record payments and residents get PDF receipts.";
const REQUEST_SETUP = { label: "Request setup", href: "/request-setup" };
export const SAMPLE_PROPERTY = "Sample: Example Residency (demo)";

// ---------- Illustrative sample data (fictional people, fictional amounts) ----------

export type BedState = "occupied" | "vacant";
export type RoomSample = { room: string; beds: BedState[] };
export type PaymentStatus = "Paid" | "Due" | "Overdue";
export type RentRow = {
  tenant: string;
  room: string;
  amount: number;
  status: PaymentStatus;
  date: string;
};
export type TenantSample = {
  name: string;
  room: string;
  bed: string;
  since: string;
};
export type OpsItem = { title: string; detail: string; tag: string };

export const sample = {
  illustrative: true,
  rooms: [
    { room: "101", beds: ["occupied", "occupied", "vacant"] },
    { room: "102", beds: ["occupied", "occupied", "occupied"] },
    { room: "103", beds: ["occupied", "vacant"] },
    { room: "201", beds: ["occupied", "occupied", "occupied", "vacant"] },
    { room: "202", beds: ["vacant", "occupied"] },
    { room: "203", beds: ["occupied", "occupied", "occupied"] },
  ] satisfies RoomSample[],
  rent: [
    {
      tenant: "Aarav Sharma",
      room: "101-A",
      amount: 8500,
      status: "Paid",
      date: "02 Nov",
    },
    {
      tenant: "Priya Nair",
      room: "102-B",
      amount: 9000,
      status: "Paid",
      date: "03 Nov",
    },
    {
      tenant: "Rohan Gupta",
      room: "103-A",
      amount: 7500,
      status: "Due",
      date: "05 Nov",
    },
    {
      tenant: "Sneha Iyer",
      room: "201-C",
      amount: 8000,
      status: "Overdue",
      date: "28 Oct",
    },
    {
      tenant: "Kabir Singh",
      room: "203-A",
      amount: 9500,
      status: "Paid",
      date: "04 Nov",
    },
  ] satisfies RentRow[],
  tenants: [
    { name: "Ananya Rao", room: "102", bed: "B", since: "Jun 2026" },
    { name: "Vikram Joshi", room: "201", bed: "A", since: "Aug 2026" },
    { name: "Meera Pillai", room: "203", bed: "C", since: "Sep 2026" },
    { name: "Arjun Mehta", room: "101", bed: "B", since: "Oct 2026" },
  ] satisfies TenantSample[],
  ops: [
    {
      title: "Water purifier service",
      detail: "Ground floor · noted 3 Nov",
      tag: "To follow up",
    },
    {
      title: "Room 202 move-out",
      detail: "Bed A frees up on 15 Nov",
      tag: "This week",
    },
    {
      title: "Electricity meter reading",
      detail: "All floors · monthly record",
      tag: "Recorded",
    },
    {
      title: "New tenant documents",
      detail: "Room 103 · Bed B",
      tag: "To follow up",
    },
  ] satisfies OpsItem[],
  dashboard: {
    tiles: [
      { label: "Total beds", value: "48" },
      { label: "Occupied", value: "41" },
      { label: "Vacant", value: "7" },
      { label: "Dues outstanding", value: "₹38,000" },
    ],
    summary:
      "Sample dashboard for a fictional hostel showing bed counts, outstanding dues, recently recorded payments and dues to follow up.",
  },
};

// ---------- Sections ----------

export const content = {
  hero: {
    badge: "Hostel & PG Management SaaS for India",
    headlineProblem:
      "Manual rent tracking and zero visibility across properties belong in the past.",
    headlineResolution:
      "Run every bed, rent payment, and tenant record with complete clarity.",
    lead: "Built specifically for hostel and PG owners across India. Request setup, and our team adds your property, rooms and rent records for you and emails your login within 24 hours of payment.",
    primaryCta: REQUEST_SETUP,
    secondaryCta: { label: "See how it works", href: "#how-it-works" },
    previewCaption: SCREENSHOT_CAPTION,
    tickerLabel: "Core Capabilities",
    ticker: [
      "Rooms",
      "Beds",
      "Occupancy",
      "Tenant records",
      "Allocations",
      "Monthly rent",
      "Recorded payments",
      "Outstanding dues",
      "Move-ins",
      "Move-outs",
      "Property notes",
    ],
  },
  problem: {
    badge: "The Everyday Chaos",
    title: "Running a hostel shouldn't mean chasing information across tools.",
    lead: "When rent notes, room registers, and tenant requests live in scattered places, you spend more time investigating confusion than running your business.",
    cards: [
      {
        id: "whatsapp-rent",
        icon: "chat" as IconName,
        title: "Rent tracked across three WhatsApp groups",
        body: "Screenshots of UPI transfers pile up in personal chats. You spend the first ten days of every month matching bank credits to tenant names, while unrecorded dues slip through the cracks.",
        tag: "Delayed collections",
        answer: "One rent ledger for every resident",
        accent: "brick" as const,
      },
      {
        id: "hall-walking",
        icon: "bed" as IconName,
        title: "No idea which beds are free without walking the halls",
        body: "When an enquiry walks in, you have to call your warden, check a paper register, or physically check room keys. Empty beds sit vacant for days because nobody has an accurate headcount.",
        tag: "Lost vacancy revenue",
        answer: "Free beds shown room by room",
        accent: "amber" as const,
      },
      {
        id: "lost-records",
        icon: "notebook" as IconName,
        title: "No record of who approved what",
        body: "Security deposit refunds, notice periods, and maintenance agreements live in verbal promises or scattered notes. When staff changes or a tenant vacates, you are left with awkward arguments and zero proof.",
        tag: "Disputed deposits",
        answer: "Refunds and approvals logged by name",
        accent: "slate-ink" as const,
      },
    ],
  },
  outcomes: {
    title: "Three things you should always know",
    lead: `${name} is designed around the questions owners ask every day.`,
    cards: [
      {
        id: "occupancy",
        title: "Know your occupancy",
        body: "Designed to keep room and bed availability visible and organized.",
      },
      {
        id: "rent",
        title: "Track rent with clarity",
        body: "Designed to help you review recorded payments and outstanding dues.",
      },
      {
        id: "records",
        title: "Keep operations organized",
        body: "Designed to make tenant and property information easier to find.",
      },
    ],
  },
  platform: {
    title: "Everything your hostel needs to stay organized.",
    tabs: [
      {
        id: "rooms",
        label: "Rooms & occupancy",
        description:
          "Set up rooms and beds once, then see which beds are occupied and which are vacant without walking the corridors.",
      },
      {
        id: "tenants",
        label: "Tenants & allocations",
        description:
          "Keep each tenant's details with the room and bed they're allocated, so allocations stay clear when people move.",
      },
      {
        id: "rent",
        label: "Rent & payments",
        description:
          "Record what's due each month and the payments you receive, and see who still has dues outstanding. Payments are recorded by you.",
      },
      {
        id: "operations",
        label: "Property operations",
        description:
          "Note the everyday things that need doing around the property, so nothing depends on someone remembering it.",
      },
    ],
  },
  attention: {
    title: "Know what needs your attention.",
    lead: "One view, designed to surface what matters this week, before it becomes a problem.",
    items: [
      { label: "Vacant beds", text: "Which beds are free to fill right now." },
      {
        label: "Dues outstanding",
        text: "Which tenants still owe rent this month.",
      },
      {
        label: "Move-ins and move-outs",
        text: "Who arrives and who leaves this week.",
      },
      {
        label: "Notes to follow up",
        text: "Property tasks you wrote down and haven't closed.",
      },
    ],
  },
  features: {
    eyebrow: "Everything You Need",
    title: "Purpose-built tools for modern hostel & PG management.",
    lead: "Every capability is engineered to deliver immediate operational outcomes first, backed by dependable automation mechanisms.",
    groups: [
      {
        id: "billing",
        eyebrow: "Predictable Cashflow",
        title: "Billing",
        description:
          "Clear rent ledgers, automatic monthly charges, and a receipt for every payment.",
        cards: [
          {
            id: "automatic-rent",
            title: "Automatic Monthly Rent",
            outcome:
              "Never calculate rent amounts by hand on the 1st of the month.",
            mechanism:
              "Each month's rent is raised automatically from the resident's agreed rate, and pro-rated for anyone who joins mid-month.",
            icon: "rupee" as IconName,
            tag: "Monthly Rent",
            accent: "moss" as const,
          },
          {
            id: "rent-reminders",
            title: "Automatic Rent Reminders",
            outcome: "Stop chasing residents for rent one by one.",
            mechanism:
              "Residents with unpaid rent get a reminder in the app 2 days before the due date, then 3 and 10 days after it. Managers can also send one at any time.",
            icon: "bell" as IconName,
            tag: "Before & After Due Date",
            accent: "slate-ink" as const,
          },
          {
            id: "late-fees",
            title: "Late Fees",
            outcome:
              "Encourage punctual payments without uncomfortable arguments.",
            mechanism:
              "Set one flat fee and a grace period. The fee is added once to rent that's still unpaid after that, and stays off until you turn it on.",
            icon: "warning" as IconName,
            tag: "Flat Late Fee",
            accent: "amber" as const,
          },
          {
            id: "online-rent",
            title: "Online Rent Payment",
            outcome: "Online rent payment is coming soon.",
            mechanism:
              "Today, managers record payments and residents get PDF receipts.",
            icon: "creditCard" as IconName,
            tag: "Coming Soon",
            accent: "slate-ink" as const,
          },
          {
            id: "deposits-refunds",
            title: "Deposits & Refunds",
            outcome:
              "Settle move-out deposits from a written record, not from memory.",
            mechanism:
              "Each deposit is its own charge in the ledger. Record a full or partial refund with the amount and the reason.",
            icon: "shield" as IconName,
            tag: "Deposit Record",
            accent: "moss" as const,
          },
          {
            id: "pdf-receipts",
            title: "PDF Receipts",
            outcome:
              "Give residents a payment record they can share with their parents.",
            mechanism:
              "Every recorded payment has a downloadable PDF receipt with its number, date, method and reference.",
            icon: "fileText" as IconName,
            tag: "Downloadable PDF",
            accent: "slate-ink" as const,
          },
        ],
      },
      {
        id: "operations",
        eyebrow: "On-Ground Control",
        title: "Operations",
        description:
          "Keep requests, repairs, visitors and stock on record without paper logbooks.",
        cards: [
          {
            id: "complaints",
            title: "Complaints",
            outcome:
              "Fix plumbing, electrical, and room issues before residents get frustrated.",
            mechanism:
              "Residents raise a complaint with a category and up to three photos or short videos. You assign it to staff, and every status change is recorded.",
            icon: "wrench" as IconName,
            tag: "Ticket Tracker",
            accent: "brick" as const,
          },
          {
            id: "leave-requests",
            title: "Leave Requests",
            outcome: "Know who has approved leave without a paper register.",
            mechanism:
              "Residents apply with dates, destination, contact number and reason. The warden is notified and approves or rejects, and the resident gets the decision.",
            icon: "calendar" as IconName,
            tag: "Leave Approval",
            accent: "amber" as const,
          },
          {
            id: "visitors",
            title: "Visitor Logs",
            outcome: "Keep a clear visitor record without a paper book.",
            mechanism:
              "Residents request visits ahead, or staff log walk-ins, with name, phone, relation, purpose, and check-in and check-out times.",
            icon: "users" as IconName,
            tag: "Visitor Record",
            accent: "slate-ink" as const,
          },
          {
            id: "student-documents",
            title: "Student Documents",
            outcome: "See whose paperwork is complete and whose is missing.",
            mechanism:
              "Residents upload their ID proof, rent agreement, police verification and other papers. You mark each one verified, or reject it with a reason, and the resident is notified.",
            icon: "fileText" as IconName,
            tag: "Verification",
            accent: "moss" as const,
          },
          {
            id: "maintenance-tickets",
            title: "Maintenance Tickets",
            outcome: "Follow every repair from report to completion.",
            mechanism:
              "Log each job with a category, location and priority, assign staff or a vendor, and compare estimated with actual cost.",
            icon: "layout" as IconName,
            tag: "Repair Costs",
            accent: "moss" as const,
          },
          {
            id: "inventory",
            title: "Inventory",
            outcome: "Know what's in the store room and what's running low.",
            mechanism:
              "Track the quantity and unit cost of each item, record stock in and out, and see which items have reached their reorder level.",
            icon: "box" as IconName,
            tag: "Stock Levels",
            accent: "slate-ink" as const,
          },
        ],
      },
      {
        id: "communication",
        eyebrow: "Notices & Alerts",
        title: "Communication",
        description:
          "Keep residents, wardens and staff informed, and hear back from residents.",
        cards: [
          {
            id: "targeted-notices",
            title: "Targeted Notices",
            outcome:
              "Deliver important updates to the right residents without spamming everyone.",
            mechanism:
              "Publish a notice to the whole property, or only to the floors or rooms you choose, and see how many residents have read it.",
            icon: "bell" as IconName,
            tag: "By Floor or Room",
            accent: "slate-ink" as const,
          },
          {
            id: "emergency-alerts",
            title: "Resident SOS Alerts",
            outcome:
              "Know about an emergency as soon as a resident reports it.",
            mechanism:
              "A resident raises a medical, fire or security alert with their location. The property's managers and the owner are notified. When staff acknowledge it, the resident is told help is on the way, and the alert stays open until it is resolved.",
            icon: "warning" as IconName,
            tag: "High Priority",
            accent: "brick" as const,
          },
          {
            id: "events",
            title: "Events",
            outcome: "Let every resident know what's on and where.",
            mechanism:
              "Schedule an event with its date, time, place and capacity. Residents see it in their portal and are notified if it's cancelled.",
            icon: "calendar" as IconName,
            tag: "Hostel Events",
            accent: "amber" as const,
          },
          {
            id: "feedback",
            title: "Resident Feedback",
            outcome: "Hear what residents think before they move out.",
            mechanism:
              "Residents rate food, cleanliness, staff, internet and more from 1 to 5 stars with a comment, by name or anonymously. You see the average for each category.",
            icon: "star" as IconName,
            tag: "Star Ratings",
            accent: "moss" as const,
          },
          {
            id: "staff-management",
            title: "Staff Management",
            outcome:
              "See who works at each property, in which role and on which shift.",
            mechanism:
              "One staff directory covers wardens, security, housekeeping, cooks and more. Assign complaints and maintenance tickets to the right person.",
            icon: "users" as IconName,
            tag: "Staff Directory",
            accent: "moss" as const,
          },
        ],
      },
    ],
  },
  roles: {
    eyebrow: "Strict Role Scoping",
    title: "Built for every role",
    lead: "Data stays strictly scoped to each person's responsibilities. Everyone sees only what they need to do their job.",
    columns: [
      {
        id: "owner",
        title: "Owner",
        tagline: "Portfolio-wide view across all properties",
        badge: "Macro Portfolio Scope",
        accent: "slate-ink" as const,
        scopeStatement:
          "Complete financial and occupancy oversight across single or multiple properties.",
        whatTheySee: [
          "Rent expected, rent collected and arrears across all properties",
          "Occupancy rates and vacant beds for each property",
          "Properties compared side by side, including open complaints",
          "Monthly trends, with dues and transactions you can export as CSV",
        ],
        restrictedBoundary:
          "Leave-request alerts stay off unless the owner turns them on.",
      },
      {
        id: "warden",
        title: "Manager / Warden",
        tagline: "Runs one property day-to-day",
        badge: "Property Operational Scope",
        accent: "amber" as const,
        scopeStatement:
          "Smooth on-ground execution, instant room visibility, and calm daily property management.",
        whatTheySee: [
          "Live floor-wise bed allocation map for their assigned property only",
          "Admissions, move-outs, payments and rent reminders",
          "Maintenance tickets and complaints, assigned to staff and tracked",
          "Visitor check-ins, leave approvals and document verification",
          "Resident SOS alerts to acknowledge and resolve",
        ],
        restrictedBoundary:
          "Strictly scoped to their assigned building; zero access to other properties or owner banking credentials.",
      },
      {
        id: "student",
        title: "Student / Resident",
        tagline: "Sees dues, raises complaints, requests leave, reads notices",
        badge: "Personal Account Scope",
        accent: "moss" as const,
        scopeStatement:
          "A clear personal record of rent, requests and notices.",
        whatTheySee: [
          "Their personal room/bed allocation and agreed monthly rate breakdown",
          "Rent dues, payment history and PDF receipts",
          "Complaints with photos or video, and a notification when the status changes",
          "Leave and visitor requests with their approval status",
          "Notices and events, documents to upload, and feedback with star ratings",
          "An SOS alert to managers and the owner",
        ],
        restrictedBoundary:
          "Sees strictly their personal account; zero access to other tenants' dues, phone numbers, or property financial data.",
      },
    ],
  },
  howItWorks: {
    eyebrow: "Fast & Predictable Setup",
    title: "How It Works",
    lead: "Go from scattered registers to a calm, automated property in four straightforward steps.",
    steps: [
      {
        step: "01",
        title: "Add your property",
        outcome: "Send us your layout and we map it for you.",
        description:
          "Tell us your floors, rooms and bed sharing (single, double, triple or quad) with monthly rates. Our team adds them for you.",
        icon: "building" as IconName,
        tag: "Layout Setup",
      },
      {
        step: "02",
        title: "Invite staff & residents",
        outcome: "Onboard your team without paper forms.",
        description:
          "Assign wardens to their respective properties with scoped manager permissions; residents receive secure onboarding links to their personal portal.",
        icon: "users" as IconName,
        tag: "Role Scoping",
      },
      {
        step: "03",
        title: "Billing and requests run themselves",
        outcome: "Put rent tracking and operations on autopilot.",
        description:
          "Rent is raised automatically each month, every recorded payment gets a PDF receipt, and complaints reach the property's warden directly.",
        icon: "creditCard" as IconName,
        tag: "Automation",
      },
      {
        step: "04",
        title: "See everything in one place",
        outcome: "Gain total peace of mind from any device.",
        description:
          "Owners monitor portfolio revenue and occupancy live; wardens resolve daily tasks calmly without register books or WhatsApp chaos.",
        icon: "layout" as IconName,
        tag: "Full Visibility",
      },
    ],
  },
  gettingStarted: {
    title: "Getting started should be simple.",
    lead: "Early access is personal. A person on our team reads every request.",
    steps: [
      {
        title: "You request early access.",
        body: "Share a few details about your property using the form below.",
      },
      {
        title: "We review your request.",
        body: "Our team reads each request to understand who it's from and what you need.",
      },
      {
        title: "We contact you.",
        body: "After reviewing it, we get in touch to learn how you run your property today.",
      },
      {
        title: "You help shape what we build.",
        body: "Your feedback decides what we build first and how it works.",
      },
    ],
  },
  why: {
    title: `Why ${name}`,
    lead: "Built around one kind of business, by listening to the people who run it.",
    cards: [
      {
        icon: "bed",
        title: "Built for hostels & PGs",
        body: "Rooms, beds, tenants and monthly rent: the way hostels and PGs actually work.",
      },
      {
        icon: "layout",
        title: "Everything in one place",
        body: "Designed to replace the mix of registers, spreadsheets and chat threads.",
      },
      {
        icon: "eye",
        title: "Clear view of occupancy & dues",
        body: "Designed to show what's vacant and what's outstanding without counting by hand.",
      },
      {
        icon: "handshake",
        title: "Shaped with operators",
        body: "Owners who join early access help decide what gets built and how.",
      },
    ] satisfies { icon: IconName; title: string; body: string }[],
  },
  earlyAccess: {
    title: "Help us build a better way to manage hostels.",
    lead: `Join the ${name} early-access list and help shape a simpler way to manage hostel and PG operations.`,
    afterSubmit:
      "Our team reviews every request and will contact you after reviewing it. We can't promise a demo or an onboarding date yet.",
    notice:
      "We use these details only to review your request and contact you about early access. You can withdraw your consent at any time.",
    success: {
      title: "Thank you — your request has reached us.",
      body: "Our team will contact you after reviewing it. We'll use these details only for that.",
    },
    disabled: {
      title: "Our early-access form isn't connected yet.",
      withContact: "You can still reach us directly:",
      withoutContact:
        "Please check back soon. The form will open once it's ready to receive requests.",
    },
    errors: {
      invalid: "Please fix the following",
      rejected:
        "We couldn't accept this submission. Please reload the page and try again.",
      notConfigured: "Our early-access form isn't connected yet.",
      upstream:
        "We couldn't send your request. Your details are still here — please try again.",
      rateLimited: "Too many attempts. Please wait a minute and try again.",
    },
    fields: {
      name: { label: "Full name", placeholder: "" },
      property: { label: "Property or business name", placeholder: "" },
      contactLegend: "How can we reach you? Enter at least one.",
      phone: { label: "Mobile number", placeholder: "e.g. 98765 43210" },
      email: { label: "Email", placeholder: "e.g. name@example.com" },
      city: { label: "City", placeholder: "e.g. Pune" },
      beds: {
        label: "Approx. number of beds",
        placeholder: "Choose a range",
        options: [
          { value: "under-20", label: "Under 20" },
          { value: "20-50", label: "20–50" },
          { value: "51-150", label: "51–150" },
          { value: "over-150", label: "More than 150" },
        ],
      },
      properties: {
        label: "Number of properties",
        placeholder: "Choose one",
        options: [
          { value: "1", label: "1" },
          { value: "2-3", label: "2–3" },
          { value: "4+", label: "4 or more" },
        ],
      },
      challenge: {
        label: "Your biggest operational challenge",
        placeholder: "",
      },
      consent: `I agree that the ${name} team may use these details to contact me about early access, as described in the`,
      consentLink: "privacy notice",
    },
  },
  pricing: {
    title: "One plan. Every feature included.",
    lead: "Every hostel and PG gets the same product, whatever its size. Tell us about yours and we'll reply within 24 hours.",
    priceLabel: "Contact us for pricing",
    priceNote:
      "No tiers to compare and no features held back. Our team sets up your account for you.",
    includedTitle: "What's included",
    alsoIncluded:
      "Also included: room and bed occupancy, resident admission and move-out, every property in one owner account, property comparison and monthly trends, CSV exports, account setup by our team, and email support.",
    onlineRentNote: ONLINE_RENT,
    setupNote:
      "After payment, our team sets up your account and emails your login within 24 hours. No payment is taken on this site.",
    cta: REQUEST_SETUP,
  },
  requestSetup: {
    title: "Request setup",
    lead: "Email us a few details about your hostel or PG. We reply within 24 hours with your price and next steps. No payment is taken on this site.",
    detailsTitle: "What to send us",
    details: [
      "Your name",
      "Hostel or PG name",
      "City",
      "Number of properties",
      "Total number of beds",
      "Best number to reach you (optional)",
    ],
    emailSubject: "Request setup",
    emailIntro: `Hello, I'd like to set up ${name} for my hostel or PG.`,
    emailButton: "Email your request",
    emailFallback:
      "The button opens your email app with these details ready to fill in. If it doesn't open, write to",
    steps: [
      {
        title: "We reply within 24 hours",
        body: "We answer your questions and confirm your price and how to pay.",
      },
      {
        title: "You send us your property details",
        body: "Your room layout, sharing types, monthly rates and resident list.",
      },
      {
        title: "We set up your account",
        body: "Our team adds everything for you and emails your login within 24 hours of payment.",
      },
    ],
  },
  faq: {
    eyebrow: "Clear Answers",
    title: "Frequently Asked Questions",
    lead: `Everything you need to know about ${name}'s live management platform.`,
    items: [
      {
        q: `What operations does ${name} manage?`,
        a: `${name} manages your entire daily property workflow: room and bed occupancy, automatic monthly rent, complaints and maintenance tickets, leave requests, visitor records, student documents, events, resident feedback and inventory — all unified in one live system.`,
      },
      {
        q: "Can I manage multiple properties from one account?",
        a: "Yes. One owner account covers all your hostels and PGs. You can compare occupancy, rent collected and open complaints for every property from one dashboard.",
      },
      {
        q: "Can residents pay rent online?",
        a: ONLINE_RENT,
      },
      {
        q: "How do wardens and residents access the platform?",
        a: `${name} provides dedicated role-scoped access for every user. Wardens manage residents, complaints, leave and visitors on their property dashboard, while students use a lightweight personal portal to view dues, submit repair requests, apply for leave, and read notices.`,
      },
      {
        q: "How do I get started?",
        a: "Request setup by email. We reply within 24 hours and confirm your price. There is nothing to configure yourself: after payment, our team collects your room layout, sharing types and resident list, sets up your account, and emails your login within 24 hours.",
      },
    ],
  },
  finalCta: {
    headline:
      "Run every room, rent rupee, and tenant request with total clarity.",
    cta: REQUEST_SETUP,
  },
  footer: {
    columns: [
      {
        title: "Product",
        links: [
          { label: "Platform", href: "/#platform" },
          { label: "Features", href: "/#features" },
          { label: "How it works", href: "/#how-it-works" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Early access", href: "/#early-access" },
          { label: "Contact", href: "/#early-access" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy", href: "/privacy" },
          { label: "Terms", href: "/terms" },
        ],
      },
    ],
    statement: `${name} is in early access. Product screens on this site are illustrative and use sample data.`,
  },
};
