/** Placeholder until real case-study blurbs are wired up. */
export const projectTileHoverPlaceholder =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.";

export type ProjectTile = {
  id: string;
  href: string | null;
  label: string;
  pills?: string[];
  /** Required unless `comingSoon` is set. */
  imageSrc?: string;
  imageAlt: string;
  /** Shown in the overview overlay; defaults to placeholder copy. */
  hoverBlurb?: string;
  role?: string;
  /** Renders a compact color card (no image) with the description inside it. */
  tileColor?: string;
  /** Column span in the 12-column project wall. */
  colSpan: 3 | 4 | 6 | 12;
  /** Force tile to start at column 1 on a new row. */
  startAtColumnOne?: boolean;
  /** Crop: image extends past the bottom of the tile (overflow hidden). */
  imageBleedBottom?: boolean;
  /** Renders a "Coming soon" placeholder in place of an image. */
  comingSoon?: boolean;
  /** Small link shown at the right of the title row (needs `href`). */
  ctaLabel?: string;
};

export const projectTiles: ProjectTile[] = [
  {
    id: "creator-tax-recommendation-engine",
    href: "/projects/creator-tax-recommendation-engine",
    ctaLabel: "View HTML Prototype",
    label: "Cookie Finance Creator Tax Recommendation Engine",
    imageSrc: "/images/projects/creator-tax-recommendation-engine.png?v=1",
    imageAlt:
      "Cookie Finance Creator Tax Recommendation Engine: estimated savings summary and recommended tax strategies such as SEP IRA, S Corp, Home Office and Vehicle.",
    colSpan: 12,
    hoverBlurb:
      "A personalized engine that surfaces the tax strategies each creator qualifies for, estimates what they could save, and guides them into getting started.",
    role: "Director & Lead Designer",
  },
  {
    id: "creator-tax-profile",
    href: "/projects/creator-tax-profile",
    ctaLabel: "View HTML Prototype",
    label: "Cookie Finance Creator Tax Profile",
    imageSrc: "/images/projects/creator-tax-profile.png?v=2",
    imageAlt: "Cookie Finance Creator Tax Profile: tax return details, client info, return status and document requests.",
    colSpan: 12,
    hoverBlurb:
      "A consolidation of tax information for Cookie Finance tax and accounting teams to complete a creator's taxes. Data pulls from multiple creator inputs and aligns to internal review processes and 3rd party tax filing software.",
    role: "Director & Lead Designer",
  },
  {
    id: "account-connection-highlight",
    href: null,
    label: "Cookie Finance Account Connection Highlight",
    imageSrc: "/images/projects/account-connection-highlight.png?v=3",
    imageAlt:
      "Cookie Finance Account Connection Highlight: the final client dashboard with a highlighted teal Connect existing bank accounts card, beside a grid of eight earlier dashboard explorations.",
    colSpan: 12,
    hoverBlurb:
      "Exploring UI tweaks to the client dashboard to drive users toward the task of connecting their accounts to unlock the internal tax team. A larger redesign is planned for the following tax season.",
    role: "Director & Lead Designer",
  },
  {
    id: "logixboard-customer-experience-portal",
    href: null,
    label: "Logixboard Customer Experience Portal",
    pills: [
      "SaaS Design",
      "Enterprise UX",
      "Design Systems",
      "Data Visualization",
      "White Label",
    ],
    imageSrc: "/images/projects/logixboard-customer-experience-portal.png?v=2",
    imageAlt: "Logixboard Customer Experience Portal.",
    colSpan: 12,
    hoverBlurb:
      "A white-labeled portal giving freight forwarders the ability to provide their customers with shipment and order visibility, analytics, and communication across the lifecycle of a job.",
    role: "Director & Lead Designer",
  },
  {
    id: "clockwork",
    href: null,
    label: "Logixboard Outlook AI Email Companion",
    pills: [
      "Design Systems",
      "User Research",
      "Journey Mapping",
      "AI Prototyping",
      "Enterprise UX",
    ],
    imageSrc: "/images/projects/clockwork-shipment-ui.png?v=13",
    imageAlt: "Logixboard Outlook AI Email Companion.",
    colSpan: 12,
    hoverBlurb:
      "An AI-powered email tool built for freight forwarder operations teams, reducing the overhead of customer communications and eliminating the constant back-and-forth between email and logistics software.",
    role: "Director & Lead Designer",
  },
  {
    id: "logixboard-cx-analytics-vision",
    href: null,
    label: "Logixboard Customer Experience Analytics Design Vision",
    pills: [
      "Design Vision",
      "Stakeholder Presentations",
      "Data Visualization",
      "Enterprise UX",
      "Design Systems",
    ],
    imageSrc: "/images/projects/logixboard-cx-analytics-vision.png?v=6",
    imageAlt: "Logixboard Customer Experience Analytics Design Vision.",
    colSpan: 12,
    hoverBlurb:
      "Defining the design direction for a full redesign of the Logixboard Customer Experience Analytics product. Inspiration was gathered and refined into two distinct directions presented to stakeholders. The final execution took a more restrained approach - steering away from gradients and glows in favor of something that felt more at home with an enterprise audience and cohesive within the broader product.",
    role: "Director & Lead Designer",
  },
  {
    id: "logixboard-design-system",
    href: null,
    label: "Logixboard Design System",
    pills: ["Design systems", "Design leadership"],
    imageSrc: "/images/projects/logixboard-design-system.png?v=9",
    imageAlt: "Logixboard Design System.",
    colSpan: 12,
    hoverBlurb:
      "At Logixboard, I was brought in to champion the design team and elevate product consistency through a refined design system. Leveraging MUI as a foundation, I partnered with design and engineering to build a scalable system adopted across the entire product.",
    role: "Director & Lead Designer",
  },
  {
    id: "design-principles-skills-career-matrix",
    href: null,
    label: "Company Design Principles, Team Skills Assessment & Career Matrix Development",
    pills: [
      "Design Leadership",
      "Team Development",
      "Career Frameworks",
      "Workshop Facilitation",
      "Org Design",
    ],
    imageSrc: "/images/projects/design-principles-skills-career-matrix.png?v=2",
    imageAlt: "Company design principles, team skills assessment, and career matrix development.",
    colSpan: 12,
    hoverBlurb:
      "Defining guiding design principles to anchor decisions and drive alignment, assessing team strengths to understand the balance of skills and identify areas to grow or hire toward, and building a career ladder matrix to bring structure and clarity to employee growth conversations.",
    role: "Director",
  },
  {
    id: "bsx",
    href: null,
    label: "BSX Endurance Tracker",
    imageAlt: "BSX Endurance Tracker.",
    colSpan: 3,
    tileColor: "var(--neutral-400)",
    hoverBlurb:
      "A connected wearable and companion app for endurance athletes focused on measuring and improving VO2 Max, with guided testing protocols and a workout tracker that feeds into a desktop analytics platform.",
    role: "Interaction Design & Research",
  },
  {
    id: "under-armour",
    href: null,
    label: "UA Sales App",
    imageAlt: "Under Armour Sales Associate Application.",
    colSpan: 3,
    tileColor: "var(--neutral-400)",
    hoverBlurb:
      "An internal mobile tool that empowers Under Armour store associates to engage customers on the sales floor, check live inventory, and place orders in real time - without stepping away.",
    role: "Interaction Design & Research",
  },
  {
    id: "spreadfast",
    href: null,
    label: "Spredfast Analytics Dashboard",
    imageAlt: "Spredfast Analytics Dashboard.",
    colSpan: 3,
    tileColor: "var(--neutral-400)",
    hoverBlurb:
      "An enterprise reporting tool for social media marketers to track, measure, and analyze campaign performance across multiple social channels from a single dashboard.",
  },
  {
    id: "beam",
    href: null,
    label: "Beam Connect Home App",
    imageAlt: "Beam Connect Home App.",
    colSpan: 3,
    tileColor: "var(--neutral-400)",
    hoverBlurb:
      "A mobile app built at the dawn of the connected home movement, giving users one place to control a wide range of smart devices - lights, outlets, and thermostats - regardless of manufacturer.",
  },
  {
    id: "general-motors",
    href: null,
    label: "GM AR Manual",
    imageAlt: "General Motors Augmented Reality Manual.",
    colSpan: 3,
    tileColor: "var(--neutral-400)",
    hoverBlurb:
      "A General Motors Augmented Reality concept that uses the phone's camera to overlay step-by-step instructions for routine vehicle maintenance tasks like jumping a battery or changing a tire.",
  },
  {
    id: "cigna",
    href: null,
    label: "Cigna Insurance Mobile Wallet",
    imageAlt: "Cigna Insurance Mobile Wallet.",
    colSpan: 3,
    tileColor: "var(--neutral-400)",
    hoverBlurb:
      "An all-in-one insurance app that helps members stay on top of deductibles, manage their HSA, access digital insurance cards, and find in-network providers - all from their phone.",
  },
  {
    id: "scotts",
    href: null,
    label: "Scotts Mobile Gardening Guide",
    imageAlt: "Scotts Mobile Gardening Guide.",
    colSpan: 3,
    tileColor: "var(--neutral-400)",
    hoverBlurb:
      "A marketing initiative from Scotts designed to bring younger audiences into gardening through personalized how-to content and themed garden ideas tailored to the user's growing location.",
  },
  {
    id: "i-mutualmobile",
    href: null,
    label: "MM Allocation App",
    imageAlt: "Mutual Mobile Internal Allocation Tool.",
    colSpan: 3,
    tileColor: "var(--neutral-400)",
    hoverBlurb:
      "An internal resource and budget management tool built at Mutual Mobile, bringing visibility and control to project-by-project planning, employee allocation, and budget tracking.",
  },
];
