// Public copy: case content for the open-source version of the site.
// Locked and unpublished client cases are not included.
export const cases = [
  {
    "slug": "design-bot",
    "sk": "impact",
    "layout": "impact",
    "client": "Pods",
    "tag": "Design ops & AI automation",
    "kind": "ops",
    "year": "2026",
    "wide": true,
    "live": "https://porto-design-bot-case.vercel.app/",
    "cover": [
      "bot-hero",
      "bot-flow",
      "bot-charts"
    ],
    "screens": [
      [
        "bot-hero",
        "The case at a glance: 140 requests, 92% completed, turnaround cut in half"
      ],
      [
        "bot-flow",
        "One request end to end: AI triage, a Linear task and a DM to each side"
      ]
    ],
    "figures": [
      [
        "bot-gate",
        "The brief check rejects a placeholder before the request exists."
      ],
      [
        "bot-system",
        "Five steps and a loop that closes itself."
      ],
      [
        "bot-charts",
        "Requests per month, and median days to done falling after the feedback loop went live on 28 October."
      ],
      [
        "bot-briefs",
        "Before and after: turnaround and brief quality, with the limits of the data stated next to them."
      ],
      [
        "bot-mix",
        "What people asked for: 69% were social posts, which made final copy mandatory for text pieces."
      ]
    ],
    "title": "Design Bot: one Slack command for every design request",
    "summary": "As Head of Design at Pods, I turned scattered Slack asks into a system that checks the brief, triages it with AI, tracks it in Linear and keeps the requester informed. I designed it and built it myself.",
    "role": "Founding Designer, design and build end to end",
    "context": "I supported Product, Tech, BD and Marketing alone, plus branding, decks and the design system. Requests arrived as Slack messages, DMs and comments in meetings. Four failures kept repeating: no single queue, incomplete briefs, no prioritization, and no feedback, so requesters pinged me for status.",
    "stats": [
      {
        "v": "140",
        "l": "requests handled in 6.5 months"
      },
      {
        "v": "92%",
        "l": "completed: 129 done, 7 canceled"
      },
      {
        "v": "5.8 → 2.7",
        "l": "median days from request to done"
      },
      {
        "v": "25+",
        "l": "incomplete briefs caught before design started"
      }
    ],
    "process": [
      [
        "MVP in one night",
        "A Slack form, AI triage, Notion tickets and a daily digest, built by pairing with an AI coding assistant."
      ],
      [
        "Always on",
        "Serverless functions cut AI calls short, so the bot moved to an always-on process on Railway."
      ],
      [
        "Project scoping",
        "/design-scope breaks a big brief into phased tasks with open questions, and /design-update notifies requesters."
      ],
      [
        "Linear as the source of truth",
        "When the company moved from Notion to Linear, the bot moved too, so design sat next to engineering."
      ],
      [
        "A security incident, handled",
        "The hosting provider disclosed exposed environment variables. I listed every secret, rotated each one at the source, checked the old keys no longer worked and documented the one key outside my access."
      ],
      [
        "Closing the loop",
        "DM confirmations, one-click status buttons and a signed Linear webhook back to the requester."
      ],
      [
        "Mandatory copy",
        "Progressive fields and inline validation for copy-dependent pieces, after 69% of requests turned out to be social posts."
      ]
    ],
    "outcomes": [
      "Every ask got a task, an owner and a status: 140 requests in 6.5 months, 92% completed.",
      "Median turnaround fell from 5.8 to 2.7 days after the feedback loop went live. A before and after comparison, not a controlled test.",
      "Briefs flagged as incomplete fell from 19% to 9% after copy became mandatory, an early signal on a small sample.",
      "The pattern carried on: meeting transcripts turned into deduplicated Linear tasks, and a briefing standard for Marketing's own content bot."
    ],
    "tools": [
      "Slack Block Kit",
      "Claude API",
      "Linear API",
      "Node.js",
      "Railway",
      "Signed webhooks"
    ],
    "art": "ops",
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
  {
    "slug": "pods",
    "sk": "impact",
    "layout": "system",
    "client": "Pods",
    "tag": "Brand system for AI",
    "kind": "ai",
    "year": "2025 to 2026",
    "wide": true,
    "cover": [
      "pods-07",
      "pods-13",
      "pods-09"
    ],
    "screens": [
      [
        "pods-07",
        "Product: from API key to live product"
      ],
      [
        "pods-13",
        "Positioning: TradFi, DeFi and onchain finance"
      ],
      [
        "pods-08",
        "Proof points as glass stat cards"
      ],
      [
        "pods-16",
        "Data post with a verified figure"
      ],
      [
        "pods-17",
        "Comparison: no slippage, no surprises"
      ],
      [
        "pods-09",
        "Thought leadership on the navy archetype"
      ],
      [
        "pods-12",
        "Milestone: VASP approval in Brazil"
      ],
      [
        "pods-01",
        "Integration announcement"
      ],
      [
        "pods-20",
        "Global Neobank Alliance partner"
      ],
      [
        "pods-04",
        "Money Legos event series"
      ],
      [
        "pods-06",
        "Built for builders"
      ],
      [
        "pods-10",
        "Interview series"
      ]
    ],
    "title": "Pods: a brand system written for people and AI to follow",
    "summary": "As Head of Design at Pods, I set the brand direction, briefed the graphics and turned the result into rules, tokens and components that Claude and the whole team build from: one-pagers, landing pages, decks and posts, each reviewed before it ships.",
    "role": "Head of Design: brand direction, system and automation",
    "credit": "Brand graphics by Liyeh Myoung, freelance designer, from my briefs and reviews",
    "context": "Pods needed product, brand, marketing and design infrastructure from one in-house designer. Requests for posts, slides and one-pagers outpaced what one person could make by hand, and coding agents (Claude Code, Cursor, Devin) kept drifting from a static style guide.",
    "stats": [
      {
        "v": "138",
        "l": "content pieces in 7 months, on one system"
      },
      {
        "v": "4",
        "l": "formats automated from one system: one-pagers, landing pages, decks and posts"
      },
      {
        "v": "4",
        "l": "industry events supported with on-brand material"
      }
    ],
    "process": [
      [
        "Questions before building",
        "The system makes Claude ask four things first: format and size, which archetype, whether copy and numbers are final and where they come from, and whether any partner logo is involved."
      ],
      [
        "Voice you can check",
        "Verified numbers over adjectives, sentence case everywhere, no hype words, and a footnote with period, scope and timezone on every data piece."
      ],
      [
        "Colour with contrast built in",
        "Three archetypes, green, blue and navy, each with a 100–900 scale. The rules say which tones can carry small text and why: brand green on white is 2.4:1, so text uses the darker steps."
      ],
      [
        "Tokens and components",
        "tokens.json and tokens.css, plus GlassCard, StatCard, Pill, BuySellBar, GradientBackground and SocialPost, each with an API doc and a live preview."
      ],
      [
        "Logos and co-branding by the book",
        "Official SVGs only, never redrawn or recoloured. Co-brand lockups follow one layout, and a missing partner logo gets a labelled placeholder until the real file arrives."
      ],
      [
        "Approved references, not templates",
        "A set of approved posts documents structure and tone, to learn from and never to trace. Anything published is reviewed by me before it ships."
      ],
      [
        "The same thinking for code",
        "A handoff pipeline from Figma through Claude to Storybook, and Deframe, an MCP server that exposes the design system to coding agents directly."
      ]
    ],
    "outcomes": [
      "The team makes on-brand posts, slides and one-pagers in Claude without routing every asset through design.",
      "Content scaled to 138 pieces across X, LinkedIn, email and blog in 7 months, on one system.",
      "Brand graphics, rules and automation stayed one system, so new formats reused it instead of starting from zero."
    ],
    "tools": [
      "Claude",
      "Design tokens",
      "MCP",
      "Figma",
      "Storybook",
      "Onest + LT Superior Serif"
    ],
    "art": "ai",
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
  {
    "slug": "deframe-sdk",
    "sk": "impact",
    "layout": "system",
    "client": "Pods",
    "tag": "White-label SDK",
    "kind": "systems",
    "year": "2025",
    "title": "Deframe SDK: one wallet component library, every neobank's brand",
    "summary": "I led UX and design-system work on Pods' white-label wallet SDK, the component library neobank clients embed to offer swap, earn, stocks and onchain transfers inside their own apps.",
    "role": "Senior Product Designer",
    "context": "DeFi flows were fragmented across clients with no shared design language. Each client rebuilt UI from scratch, complex flows like stock orders and cross-chain swaps lacked error and loading states, and handoff was slow with no live preview for client demos.",
    "stats": [
      {
        "v": "0",
        "l": "component code changed to brand a new client: themes are variables"
      },
      {
        "v": "6",
        "l": "money flows covered end to end: swap, earn, stocks, dashboard, deposit, withdraw"
      },
      {
        "v": "4",
        "l": "themes tested on every story: light, dark and two client brands"
      },
      {
        "v": "7×",
        "l": "lighter banner images, about 1.5MB down to under 200KB"
      }
    ],
    "process": [
      [
        "A strict token contract",
        "One flat vocabulary of CSS variables for type, text, brand, background, border, state and sizing. A client applies its brand with one override file and no component changes."
      ],
      [
        "Every state designed up front",
        "Wrong wallet, API down, quote errors, slippage warnings, insufficient balance, expired quotes, empty and loading: all designed with the happy path, not after it."
      ],
      [
        "Stocks with a sense of time",
        "A live countdown badge that shifts from green to amber to red before an order expires, and a market-closed overlay that points people to swap instead of a dead end."
      ],
      [
        "Storybook as the playground",
        "Live stories for every component, variant, state and flow, switchable across four themes from the toolbar."
      ],
      [
        "A preview link on every pull request",
        "Automatic Vercel deploys gave stakeholders and clients a live URL to review components in context, in every theme."
      ],
      [
        "Performance is design too",
        "Promotional banners were recompressed from about 1.5MB to under 200KB each with no visible loss, for faster loads on mobile connections."
      ]
    ],
    "outcomes": [
      "New clients theme the whole SDK by overriding variables, without touching component code.",
      "Live previews replaced slow design-to-dev handoff cycles.",
      "Every flow ships with its failure states, which matters when the product moves people's money."
    ],
    "tools": [
      "React",
      "TypeScript",
      "Tailwind",
      "Framer Motion",
      "Storybook",
      "Vercel",
      "Claude Code"
    ],
    "art": "sdk",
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
  {
    "slug": "uphold",
    "sk": "impact",
    "quote": {
      "text": "His contributions were decisive in shaping key initiatives, including the Liquidity Balancer, multi-approval requests, the Ledger tool in Manager, the pre-login screen, and 2FA onboarding and reset within the Life-Cycle initiative.",
      "by": "Jeison Valejo, VP of Design, Uphold",
      "note": "Translated from French"
    },
    "layout": "impact",
    "client": "Uphold",
    "tag": "Internal crypto ERP",
    "kind": "ops",
    "year": "2023 to 2024",
    "wide": true,
    "cover": [
      "up-search",
      "up-flow",
      "up-actions"
    ],
    "screens": [
      [
        "up-search",
        "Search: tabs replaced by a searchable filter by product or organization"
      ],
      [
        "up-nav",
        "Navigation: a new taxonomy, labelled items and room for new sections"
      ],
      [
        "up-actions",
        "Actions: Flag, Restrict, Block and Delete moved into one menu with defined roles"
      ],
      [
        "up-props",
        "The Figma library rebuilt with component properties and tokens"
      ]
    ],
    "figures": [
      [
        "up-flow",
        "Liquidate user funds: one request with three paths depending on the origin, annotated with developer notes."
      ],
      [
        "up-docs",
        "Component documentation: anatomy, status indicators and the accountability rules for each reviewing team."
      ]
    ],
    "title": "Uphold Manager Tool: a crypto ERP that stays simple as it grows",
    "summary": "I was principal designer for the Manager Tool, Uphold's internal ERP for FinOps, Customer Support, Compliance and Engineering. I turned complex flows and dense user data into simple actions and clear screens, while those teams kept using it every day.",
    "role": "Principal Product Designer (via Deeploy.me)",
    "context": "The Manager Tool holds every user's data and the actions teams take on it. As new partners were onboarded and the user base grew, the tab-based search and a flat menu became bottlenecks, and components behaved differently from screen to screen. Internal tools in regulated finance never get a clean rebuild, so every change had to work while the teams kept working.",
    "stats": [
      {
        "v": "−30%",
        "l": "compliance task time, from better search and filtering"
      },
      {
        "v": "4",
        "l": "teams on one system: FinOps, Support, Compliance and Engineering"
      },
      {
        "v": "460K+",
        "l": "monthly users on the Uphold design system I helped improve"
      }
    ],
    "process": [
      [
        "Search for multi-partner support",
        "The tab-based search became a bottleneck as partners were onboarded. A searchable dropdown lets agents filter by product or organization and reach the right account at scale."
      ],
      [
        "Navigation by real work",
        "A new taxonomy and labelled menu items group features by how FinOps, Support and Compliance work, with consistent icons and spacing and room for new sections."
      ],
      [
        "Rebuilding the Figma library",
        "Atoms and organisms reorganised with component properties and tokens, so new screens need fewer overrides and less review."
      ],
      [
        "Defined behaviour for actions",
        "Roles and behaviours for shared components, so engineering builds actions the same way everywhere."
      ],
      [
        "Documentation engineers can build from",
        "Anatomy, states, spacing and rules for each component, and annotated flows like liquidating user funds, with a developer note beside each decision."
      ]
    ],
    "outcomes": [
      "Roughly 30% less time on compliance tasks, from better search and filtering.",
      "Fewer manual handoffs between FinOps, Support and Compliance.",
      "The design system was reused by other internal tools.",
      "More consistency across teams, and room for new partners and features without a matching rise in effort."
    ],
    "tools": [
      "Figma",
      "Component properties and tokens",
      "Information architecture",
      "Developer documentation"
    ],
    "art": "ops",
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
  {
    "slug": "uphold-welcome",
    "sk": "impact",
    "layout": "impact",
    "client": "Uphold",
    "tag": "Welcome screen and motion",
    "kind": "ux",
    "year": "2023 to 2024",
    "wide": true,
    "cover": [
      "uw-compare",
      "uw-anim",
      "uw-spec"
    ],
    "screens": [
      [
        "uw-bench",
        "Benchmark: Coinbase leads with one promise and keeps Sign up and Log in side by side at the bottom"
      ],
      [
        "uw-compare",
        "Before and after: a converter and a small text link became one message and two clear actions"
      ],
      [
        "uw-anim",
        "The motion in four steps: brand green, the logo, the move to dark, then the welcome"
      ],
      [
        "uw-spec",
        "Handoff spec: gradient rules, a 48-character copy limit and where each button leads"
      ],
      [
        "uw-explore",
        "Explored: a markets version with campaigns, top movers and recently added assets, localised by region"
      ]
    ],
    "figures": [
      [
        "uw-dlog",
        "Decision log, May 2024: focus on Sign up and A/B test the simple screen against the current one."
      ]
    ],
    "title": "Uphold Wallet: a welcome screen that gets people in",
    "summary": "I redesigned the first screen of the Uphold app and planned its animation, so new users reach Sign up and returning users reach Log in without hunting. Conversion on the screen improved by up to 4.5%.",
    "role": "Principal Product Designer (via Deeploy.me): research, UX, motion plan and handoff",
    "creditBy": "Magda Araújo",
    "creditUrl": "https://www.linkedin.com/in/magdaraujo/",
    "credit": "Motion by Magda Araújo, motion designer, from my motion plan",
    "context": "The first screen of the Uphold app greeted everyone with a currency converter. Sign up sat at the bottom and Log in was a small text link. Many users stalled there and never found the way in, so the app lost people before they reached sign-up or login.",
    "stats": [
      {
        "v": "+4.5%",
        "l": "conversion on the welcome screen, at its peak"
      },
      {
        "v": "2",
        "l": "actions left on the screen: Sign up and Log in"
      },
      {
        "v": "3",
        "l": "animation versions explored with the motion designer before one was approved"
      }
    ],
    "process": [
      [
        "Benchmark first",
        "I compared the first screens of crypto and fintech apps, Coinbase among them, to see how each balances brand, market data and the way in."
      ],
      [
        "Explore what the screen could carry",
        "Stakeholders wanted the space for campaigns, value propositions and market data. I designed a markets version with a rolling banner, top movers and recently added assets, localised for the US, UK and EU."
      ],
      [
        "Plan the motion, then brief it",
        "I planned the sequence: brand green, the logo, the move to dark, then the welcome message and the two actions. Magda Araújo produced three versions and the team approved the third."
      ],
      [
        "Cut the screen to one job",
        "In May 2024 product and marketing agreed the goal was sign-ups. The screen kept one core message and two actions, and the busier version became a separate test."
      ],
      [
        "Hand off with rules",
        "Gradient values and movement, a 48-character limit on the message, animation in dark mode only with the device theme after the tap, and every login and sign-up error scenario reviewed with UX writing."
      ]
    ],
    "outcomes": [
      "Conversion on the welcome screen improved by up to 4.5%, measured in app analytics and events.",
      "New users see one message and two clear actions instead of a converter and a text link.",
      "Login and sign-up error scenarios reviewed with the VP of Design and rewritten with UX writing.",
      "The busier markets version stayed ready as a later test instead of delaying the launch."
    ],
    "tools": [
      "Figma",
      "Motion planning",
      "Benchmarking",
      "A/B testing",
      "UX writing"
    ],
    "art": "app",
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
  {
    "slug": "safra",
    "sk": "research",
    "resIdx": 2,
    "layout": "prototype",
    "tryP": "The real flows, rebuilt in code from the 2020 designs. Sample data only. In Portuguese, like the original app.",
    "tryList": [
      "Create your access, then confirm the code",
      "Clock in from the home screen",
      "Open a payslip",
      "Open the menu and sign the pending time card",
      "Add a dependent in My profile"
    ],
    "proto": "proto/safra.html",
    "cover": [
      "sf-home",
      "sf-login",
      "sf-menu"
    ],
    "screens": [
      [
        "sf-login",
        "Create your access: CPF and employee ID"
      ],
      [
        "sf-code",
        "Confirmation code before the first sign-in"
      ],
      [
        "sf-home",
        "Home: time clock, payslips and shortcuts"
      ],
      [
        "sf-menu",
        "Menu with pending notifications on top"
      ],
      [
        "sf-profile",
        "My profile, grouped into sections"
      ],
      [
        "sf-deps",
        "Adding a dependent, approved by HR"
      ],
      [
        "sf-badge",
        "Digital employee badge"
      ]
    ],
    "quote": {
      "text": "We're very happy with the result of the project, and with Porto's work and professionalism. He did an incredible job creating the UX for our HR app. Even without a finished design system, he created attractive designs that developers implemented easily and that our team really liked. He was very responsive and adapted quickly when our focus and deadlines changed. The end result is a beautiful, consistent UX for iOS. We hope to do more projects with him and we definitely recommend him.",
      "by": "Ana Deriggi, Head of HR, Banco Safra",
      "note": "Translated from Portuguese"
    },
    "client": "Banco Safra",
    "tag": "Research & UX",
    "kind": "ux",
    "year": "2020 to 2021",
    "title": "Rebuilding an HR app employees actually open",
    "summary": "A feature-complete HR app with no coherent system, redesigned around how Safra's own employees move through their workday.",
    "role": "Lead UX Designer (via MJV Technology)",
    "context": "The app did everything it needed to, but inconsistent design and unclear flows meant employees avoided it. The brief wasn't more features. It was making the features usable and consistent with Safra's banking apps.",
    "stats": [
      {
        "v": "34",
        "l": "user interviews in a 23-week project"
      },
      {
        "v": "46h+",
        "l": "of conversation with employees"
      },
      {
        "v": "100h",
        "l": "of insight analysis"
      },
      {
        "v": "3",
        "l": "journeys mapped"
      }
    ],
    "process": [
      [
        "Immersion",
        "Interviews and critical-point mapping to find where the app broke down for employees."
      ],
      [
        "Action plan",
        "Features grouped and improvements sequenced by effort and impact."
      ],
      [
        "Wireframes to system",
        "Screens built on a design system matching the interaction language of Safra's banking products."
      ]
    ],
    "outcomes": [
      "Search where there was none.",
      "Staff photos and a role-aware feature set made the app feel human.",
      "A content centre, manager module, dashboard and push notifications turned a feature list into a daily tool."
    ],
    "tools": [
      "Interviews",
      "Journey mapping",
      "Figma"
    ],
    "art": "hr",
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
];
