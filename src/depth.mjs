export const depth = {
  "deframe-sdk": {
    "status": "Shipped, 40+ components",
    "shows": [
      "fin",
      "systems",
      "flows",
      "eng",
      "complex"
    ],
    "ambiguity": "Each client rebuilt the UI on their own, so there was no shared answer to basic questions: what a quote error looks like, what happens when the market is closed, and how a client brands the product without forking it.",
    "d": [
      [
        "One flat token vocabulary, overridden in one file",
        "A new client brands the whole SDK without touching components, so every client stays on the same code.",
        "Per-client forks, or theme props on every component"
      ],
      [
        "Error, loading and empty states designed with the happy path",
        "In a product that moves money, the failure states are part of the product.",
        "Adding states after launch, as bugs come in"
      ],
      [
        "A market-closed screen that points to swap",
        "People who arrive outside trading hours still have something useful to do.",
        "A dead-end “market closed” message"
      ],
      [
        "A countdown badge on stock quotes",
        "Showing time left, from green to amber to red, makes an expiring quote visible before the order fails.",
        "A silent expiry and an error after submit"
      ],
      [
        "A preview link on every pull request",
        "Clients and stakeholders review real components in their own theme.",
        "Screenshots in handoff threads"
      ]
    ],
    "ripple": [
      "Swap, earn, stocks, dashboard, deposit, withdraw",
      "Four themes per component",
      "Each client's brand inside their own app",
      "Quote lifecycle: live, expiring, expired",
      "Wallet, API and balance failures"
    ],
    "eng": "I worked in the SDK's React and Tailwind codebase with the engineers. Storybook covered every component, variant and state, and automatic Vercel deploys put a live URL on every pull request, which replaced slow design-to-dev handoff cycles."
  },
  "design-bot": {
    "status": "In daily use, 8 releases",
    "shows": [
      "ambig",
      "systems",
      "flows",
      "ai",
      "eng",
      "comms"
    ],
    "ambiguity": "Nobody owned the intake. Requests came from four teams through DMs and meetings, with no shared idea of what a complete brief was or what should go first.",
    "d": [
      [
        "Meet people where they are",
        "Requests already happened in Slack, so one command opens a form there. No new tool to learn.",
        "A request portal people had to adopt"
      ],
      [
        "AI for judgment, rules for guarantees",
        "The AI suggests priority, complexity and missing info. A deadline today or tomorrow is always P0 and needs my confirmation.",
        "Letting the model set priority alone"
      ],
      [
        "Stop bad briefs at the door",
        "Copy-dependent pieces get a mandatory final copy field, and placeholders like \"tbd\" are rejected before the request exists.",
        "Chasing missing copy after work started"
      ],
      [
        "Follow the source of truth",
        "When the company moved to Linear, design moved with it and sat next to engineering.",
        "Keeping design in its own Notion silo"
      ],
      [
        "Close the loop without extra work",
        "Requesters get a DM with the task number and every status change. Only the designer can change status.",
        "Answering status pings by hand"
      ],
      [
        "Human approval on AI output",
        "Suggested priority and project scoping are shown for a person to accept, never applied silently.",
        "Applying AI suggestions automatically"
      ]
    ],
    "ripple": [
      "Requests from Marketing, BD, Product and Tech",
      "The Linear workspace, its projects and labels",
      "The designer's weekday digest at 9:00",
      "Marketing's content bot, through a shared briefing standard",
      "Meeting transcripts, turned into tasks"
    ],
    "eng": "I built it myself in Node.js with the Slack, Linear and Claude APIs, deployed on Railway, with signed webhooks and permission-aware actions. Eight releases, each answering a real failure."
  },
  "pods": {
    "status": "Live, 138 pieces published",
    "shows": [
      "ai",
      "craft",
      "systems",
      "complex",
      "comms"
    ],
    "ambiguity": "Pods had no design lead before me and no brand system anyone else could use. Requests outpaced what one person could make, and the team already used AI tools that ignored the static style guide.",
    "d": [
      [
        "Write the brand as rules an AI must follow",
        "The team already worked in Claude, Cursor and Devin. Rules those tools read beat a guide nobody opens.",
        "Routing every asset through design"
      ],
      [
        "Claude asks four questions before it builds",
        "Format, archetype, the source of each number and partner logos are where most mistakes start.",
        "Generating first and fixing in review"
      ],
      [
        "Verified numbers, with period, scope and timezone",
        "A financial company's credibility depends on figures people can check.",
        "Rounded claims and adjectives"
      ],
      [
        "Contrast rules built into the palette",
        "Brand green on white is 2.4:1, so the rules say which steps can carry small text.",
        "Using the brand colour for text everywhere"
      ],
      [
        "Everything published is reviewed by me",
        "Automation scales the output. Review keeps the quality.",
        "Fully self-serve publishing"
      ]
    ],
    "ripple": [
      "X, LinkedIn, email and blog",
      "Slides and one-pagers",
      "Partner co-branding",
      "Four industry events",
      "Coding agents, through an MCP server"
    ],
    "eng": "The same thinking went into code: a handoff pipeline from Figma through Claude to Storybook, and Deframe, an MCP server that exposes the design system to coding agents directly."
  },
  "uphold": {
    "status": "In daily use by four teams",
    "shows": [
      "regulated",
      "flows",
      "complex",
      "systems",
      "fin",
      "eng"
    ],
    "ambiguity": "Internal tools in regulated finance never get a clean rebuild. FinOps, Support and Compliance each had different needs, the number of partners kept growing, and the tool had to keep working while it changed underneath them.",
    "d": [
      [
        "A searchable filter by product or organization",
        "Tabs could not scale with every new partner. Agents need the right account on the first try.",
        "Adding a tab per partner"
      ],
      [
        "Navigation organised around real work, not the org chart",
        "FinOps, Support and Compliance move through user data in different ways.",
        "Menus that mirrored internal departments"
      ],
      [
        "One Actions menu with defined roles",
        "Flag, Restrict, Block and Delete sat side by side as equal buttons, so a destructive action was one misclick away.",
        "A row of buttons on every screen"
      ],
      [
        "The Figma library rebuilt on properties and tokens",
        "Fewer overrides and less review on every new feature.",
        "One-off components per screen"
      ],
      [
        "Written documentation for every component and flow",
        "Engineering gets one source of truth instead of resolving conflicts case by case.",
        "Deciding behaviour feature by feature"
      ]
    ],
    "ripple": [
      "Compliance case work",
      "FinOps operations, such as liquidating user funds",
      "Customer support",
      "New partners and organizations",
      "Other internal tools, through the shared design system"
    ],
    "eng": "Each component shipped with anatomy, states, spacing and behaviour rules, and complex flows came annotated with developer notes, so engineering had one source of truth."
  },
  "uphold-welcome": {
    "status": "Handed off in May 2024 for an A/B test",
    "shows": [
      "flows",
      "craft",
      "influence",
      "comms",
      "fin"
    ],
    "ambiguity": "Product, marketing and design each wanted something different from the same screen: campaigns and market data, the value proposition, or a fast way in. The brief changed between 2023 and 2024, and the project paused for months waiting for a handoff date.",
    "d": [
      [
        "One core message and two actions",
        "Most users stalled on the first screen, and every extra element competed with Sign up.",
        "A converter, campaigns and market lists on the first screen"
      ],
      [
        "Sign up as the primary action, Log in right below it",
        "The goal was new sign-ups, and returning users still need a one-tap way in.",
        "Log in as a small text link"
      ],
      [
        "Animate in dark mode only, then follow the device theme",
        "One animation is cheaper to build and keeps the brand moment the same for everyone.",
        "Two animations, one per theme"
      ],
      [
        "Test the simple screen first and keep the markets version for later",
        "A clean A/B test shows what the screen itself does to conversion.",
        "Shipping every idea in one release"
      ],
      [
        "A 48-character limit on the core message",
        "Marketing localises the message per market, and the limit protects the layout in every language.",
        "Free text per market"
      ]
    ],
    "ripple": [
      "Sign-up flow",
      "Login flow and error messages",
      "Marketing copy per market",
      "Dark and light themes",
      "The Leaf design system"
    ],
    "eng": "The handoff defined the gradient values and its slow movement, the copy limit, where each button leads, and every login and sign-up error scenario, so engineering could build and test it without guessing."
  },
  "safra": {
    "status": "Delivered with MJV",
    "shows": [
      "customer",
      "influence",
      "fin",
      "ambig"
    ],
    "ambiguity": "The app already had every feature it needed, but employees avoided it. The problem wasn't missing features, so the brief had to be reframed before any design started.",
    "d": [
      [
        "Reframe the brief from more features to usable features",
        "34 interviews showed the app broke down on clarity and consistency, not scope.",
        "Adding more features to the backlog"
      ],
      [
        "Sequence improvements by effort and impact",
        "The team could ship value early instead of waiting for a full redesign.",
        "One big release at the end"
      ],
      [
        "Match the interaction language of Safra's banking apps",
        "Employees already know those patterns.",
        "A separate visual language for HR"
      ]
    ],
    "ripple": [
      "Three employee journeys",
      "Search",
      "Manager module",
      "Content centre and push notifications",
      "Dashboard"
    ]
  }
};

export const criteria = {
  "complex": "Owning complex products",
  "ambig": "Undefined problems",
  "systems": "Systems thinking",
  "flows": "Multi-step workflows",
  "craft": "Visual craft",
  "eng": "Working with engineers",
  "influence": "Challenging requirements",
  "comms": "Explaining the why",
  "customer": "Customer first",
  "fin": "Fintech and crypto",
  "regulated": "Regulated products",
  "ai": "AI and prototyping"
};
