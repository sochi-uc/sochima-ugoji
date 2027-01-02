export type Project = {
  slug: string;
  name: string;
  line: string;
  stack: string[];
  kind: string;
  /** What was wrong before this existed. */
  problem: string;
  /** What this project does differently. */
  fresh: { title: string; body: string };
  built: string[];
  decisions: { title: string; body: string }[];
  /** Describes the still in public/thumbs/<slug>.webp. */
  alt: string;
  /** public/demos/<slug>.mp4. Steps are [seconds, caption] and match the recording. */
  demo: { seconds: number; source: string; steps: [number, string][] };
  code?: string;
  live?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "providus-rcsa",
    name: "Providus RCSA Formatter",
    line: "Turns a bank’s raw risk exports into finished Excel reports.",
    kind: "Client work, PlatView Technologies",
    stack: [".NET 10", "Clean Architecture", "ClosedXML", "Serilog"],
    problem:
      "Risk officers at Providus Bank work from RCSA reports (risk and control self-assessments). The raw Excel exports came out unformatted, so someone had to restructure, colour and check each one by hand before anyone could use it.",
    fresh: {
      title: "It works out which report it has been given",
      body: "The service reads the header row, recognises the report and applies that report’s rules. The rules live in a settings file for each report, so changing a colour or a column needs no new code.",
    },
    built: [
      "11 report types across five families, each matching the bank’s approved template.",
      "Risk colours, dropdowns, dates and wrapping applied to the finished workbook.",
      "A 1,688-row report formatted in about half a second on my laptop.",
    ],
    decisions: [
      { title: "Uploads are not trusted", body: "Files are capped at 50 MB, checked by the signature inside them and refused if they carry macros." },
      { title: "Every request can be traced", body: "Each request gets an ID in the logs, so one failed report can be followed from start to finish. 88 tests guard the output." },
    ],
    alt: "A black roller passes over a crumpled raw export and leaves a clean report behind it, with a gold header, risk colours and tidy dates",
    demo: {
      seconds: 18.3,
      source: "Real output from the service, run on a made-up file. No client data appears on this site.",
      steps: [
        [0, "A raw export: cut-off text, timestamps, no ratings"],
        [3.6, "The service checks the file and works out which report it is"],
        [7.1, "It comes back finished, in well under a second"],
        [11.5, "Dropdowns are built in, so only valid ratings can be typed"],
        [14.7, "Files with hidden macros are refused"],
      ],
    },
    note: "The code belongs to the client, so there’s no public repo.",
  },
  {
    slug: "finance-os",
    name: "Finance OS",
    line: "One private place for Naira, dollars and shares.",
    kind: "Personal product, running on my own server",
    stack: [".NET 10", "React 19", "TypeScript", "SQLite"],
    problem:
      "My money sits in bank accounts, Nigerian shares and US shares, in two currencies. I wanted one private view of all of it, with the reason behind each decision, on a server I control.",
    fresh: {
      title: "Bank statements have to prove themselves",
      body: "Before a statement is saved, every line is checked against the totals the bank printed on it. Money is stored as exact decimals, so kobo never drift the way they did in my first version.",
    },
    built: [
      "Net worth, holdings with exact cost, budgets and a journal.",
      "Live sync: every open device updates within a second.",
      "A privacy mode that takes the figures off the page completely.",
    ],
    decisions: [
      { title: "No half-applied trades", body: "Each trade changes shares and cash in one save. Two buys at the same moment can’t both spend the same balance." },
      { title: "Denied by default", body: "Every query is limited to its owner, and scripts can be given read-only keys. 207 tests cover the money rules and the security." },
    ],
    alt: "The Finance OS overview showing a sample net worth in naira, with three cards for naira, dollars and shares resting on it",
    demo: {
      seconds: 24.2,
      source: "Recorded from the running app, with its built-in sample portfolio.",
      steps: [
        [0, "Net worth in one figure: Naira, dollars and shares together"],
        [4.4, "Every holding with its exact cost, gain and share of the total"],
        [8.6, "Record a buy. The cost comes out of Naira cash"],
        [16.1, "Units, average cost and cash all update in one save"],
        [20.9, "Press H for privacy mode. The figures leave the page"],
      ],
    },
    code: "https://github.com/sochi-uc/Finance-OS",
  },
  {
    slug: "accrue",
    name: "Accrue",
    line: "A wallet API that can’t lose money or charge you twice.",
    kind: "Backend API",
    stack: [".NET 10", "Minimal APIs", "EF Core", "JWT"],
    problem:
      "A payment gets sent, the signal drops and the app tries again. If the backend isn’t careful, that retry charges the person twice, or a balance changes with nothing to show where the money went.",
    fresh: {
      title: "Every movement has two sides that cancel out",
      body: "Accrue keeps a double-entry ledger, the way accountants do, so the whole system always adds up to zero. Every payment also carries a key. Send it twice and you get the first answer back, with no second charge.",
    },
    built: [
      "Deposits, withdrawals and transfers by email, with full history. Funding is simulated.",
      "Savings plans that earn daily interest, with minimums and lock periods.",
      "Sign-in that notices when a session token has been stolen and reused.",
    ],
    decisions: [
      { title: "Interest pays once a day", body: "The database allows one payment per investment per day. The job can run hourly, at startup or by hand and still pay each day exactly once." },
      { title: "The ledger is tested as a whole", body: "31 tests run against it, including one that adds up every posting and expects zero." },
    ],
    alt: "A level balance. Ada sends minus 5,000 naira on one side, Tobi gets plus 5,000 on the other, and it rests on a zero",
    demo: {
      seconds: 17.7,
      source: "Live requests to the running API, with test accounts. The balances and ledger are read back from it.",
      steps: [
        [0, "Two people, two empty wallets"],
        [2, "Ada adds ₦20,000"],
        [5.4, "She sends Tobi ₦5,000. Both sides post together"],
        [9.5, "Her phone loses signal and sends it again. Same key, same answer, no second charge"],
        [14.5, "Every posting still adds up to zero"],
      ],
    },
    code: "https://github.com/sochi-uc/Accrue",
  },
  {
    slug: "flowdesk",
    name: "FlowDesk",
    line: "A sprint board you can run without touching the mouse.",
    kind: "Full stack web app",
    stack: ["React 19", "ASP.NET Core 10", "EF Core", "SQLite"],
    problem:
      "A board that only works by drag and drop shuts out anyone on a keyboard. It also feels slow when every move has to wait for the server.",
    fresh: {
      title: "Moves show first and confirm after",
      body: "A task moves the moment you let go. If the server says no, it slides back by itself. Alt and the arrow keys do the same job as dragging, and phones get move buttons.",
    },
    built: [
      "Board, list and insights views of the same sprint.",
      "Quick add in every column, undo for deletes, search and filters.",
      "People, labels, story points, checklists and due dates.",
    ],
    decisions: [
      { title: "Security with proof", body: "Strict cookies, protection against forged requests and rate limits, with 33 tests behind them." },
      { title: "People can leave", body: "Removing a teammate unassigns their tasks. Nothing they worked on is deleted." },
    ],
    alt: "The FlowDesk board with one task lifted between columns, and two large keys in front of it: Alt and the right arrow",
    demo: {
      seconds: 17.2,
      source: "Recorded from the running app, with example tasks.",
      steps: [
        [0, "The whole sprint on one board"],
        [3, "Add a task without leaving the column"],
        [5.5, "Drag it across. The change shows at once"],
        [9.2, "Or skip the mouse: Alt and the arrow keys move a task"],
        [13.9, "Insights show where the sprint stands"],
      ],
    },
    code: "https://github.com/sochi-uc/FlowDesk",
  },
  {
    slug: "project-aura",
    name: "Project Aura",
    line: "Reads my Telegram groups and sends me only what matters.",
    kind: "AI and data",
    stack: ["Python", "PostgreSQL", "pgvector", "LLMs"],
    problem:
      "The messages I need, like a changed call time, get buried in group chats under everything else. Reading every group to find them takes too long, and missing one costs more.",
    fresh: {
      title: "It searches by meaning and by exact words",
      body: "Aura combines both kinds of search, so it finds “when does the truss go up” and a specific name equally well. Every answer links back to the original message, so I can check it.",
    },
    built: [
      "A pipeline that collects messages and scores each one against my topics.",
      "A morning digest sent to my Telegram.",
      "A bot that answers questions and cites the messages it used.",
    ],
    decisions: [
      { title: "Models can be swapped", body: "Gemini, Groq and any OpenAI-compatible service sit behind one interface, so changing provider is a setting." },
      { title: "One owner", body: "The bot checks the Telegram user ID and answers only me." },
    ],
    alt: "Rows of dark, unreadable chat messages with three orange ones raised above them: Truss up at 8am, .NET patch is out, Two mics short",
    demo: {
      seconds: 18,
      source: "An illustrated walkthrough with made-up messages. My real chats stay private.",
      steps: [
        [0, "Group chats pile up all day"],
        [3.6, "Aura scores every message against the topics I care about"],
        [7.5, "Each morning it sends me only what matters, with links to the source"],
        [11.9, "I can ask a question in plain English"],
        [13.7, "The answer links back to the original message"],
      ],
    },
    code: "https://github.com/sochi-uc/Project-Aura",
  },
  {
    slug: "tedxcovenant-university",
    name: "TEDxCovenant University",
    line: "The event’s website, as a walk through the real venue in 3D.",
    kind: "Website, live",
    stack: ["Next.js", "Three.js", "TypeScript", "Tailwind CSS"],
    problem:
      "An event page can tell you the date. It can’t show you what it’s like to walk into the hall and take a seat.",
    fresh: {
      title: "The venue is built from code",
      body: "The campus, lobby and auditorium are modelled from photos and site video, and drawn by code in the browser. There is no app to install and no model file to download.",
    },
    built: [
      "A walk from the campus to the stage, with registration at the front desk.",
      "Past talks on the stage screen, a photo gallery and a countdown on the wall clock.",
      "A plain version at /simple for speed and accessibility.",
    ],
    decisions: [
      { title: "The 3D engine sits outside React", body: "React handles the interface and the engine handles every frame, so neither slows the other down." },
      { title: "Motion is optional", body: "Visitors who ask their device for less motion skip the fly-through and go straight to the hall." },
    ],
    alt: "The 3D auditorium seen from the seats: TEDx letters, a round red carpet, coloured stage lights and a past talk on the screen",
    demo: {
      seconds: 25.1,
      source: "Recorded on the live site.",
      steps: [
        [0, "The stage, modelled from photos and site video"],
        [3, "Take a seat in the hall. The camera moves, the page never reloads"],
        [8.1, "The clock on the wall is the real countdown"],
        [13.5, "Registration walks you out through the hall doors to the front desk"],
      ],
    },
    live: "https://tedxcovenantuniversity2027.vercel.app",
    note: "This independent TEDx event is operated under license from TED.",
  },
];
