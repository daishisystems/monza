/**
 * Monzo Money Mission — "What is a bank and why does it matter?"
 *
 * Content adapted from the Monzo × First News primary financial-literacy
 * materials (lesson plan, PowerPoint, Worksheets 1 & 2, Transaction
 * Tracker game, Parent Guide).
 *
 * SAFEGUARDING GUARDRAIL: every scenario is fictional ("imagine if…").
 * Nothing here asks about a child's real family finances, real balance,
 * or real banking habits — and no new copy may do so either.
 */

export const mission = {
  id: "what-is-a-bank",
  title: "Money Mission",
  subtitle: "What is a bank and why does it matter?",
  intro:
    "Learn how banks keep money safe, track spending, and help people make smart choices.",
  childSteps: 5,
};

/* ------------------------------------------------------------------ */
/* Screen 2 — The £500 Challenge (starter activity)                    */
/* ------------------------------------------------------------------ */

export type SafetyOption = {
  id: string;
  emoji: string;
  text: string;
  coach: string;
};

export const safetyChallenge = {
  eyebrow: "The £500 Challenge",
  prompt:
    "Imagine you are responsible for looking after £500 for your family. Where would you keep it?",
  instruction: "Rate each idea out of 5 stars — then compare.",
  criteria: {
    safety: {
      label: "Safety",
      question: "Could it be lost, stolen, or damaged?",
    },
    organisation: {
      label: "Organisation",
      question: "Could you easily check the total and track changes?",
    },
  },
  options: [
    {
      id: "bury",
      emoji: "\u{1FAB4}",
      text: "Bury it outside and write down how much you hid",
      coach:
        "This might feel hidden, but it could be lost, stolen, or damaged — and digging it up to check is hard work!",
    },
    {
      id: "hide",
      emoji: "\u{1F3E0}",
      text: "Hide it in many places around your house",
      coach:
        "Lots of hiding spots means lots of chances to forget one. How would you ever know your total?",
    },
    {
      id: "lock",
      emoji: "\u{1F512}",
      text: "Lock it in one secure place and count it regularly",
      coach:
        "Safer! But you have to do all the counting and checking yourself — and it could still be lost or damaged.",
    },
    {
      id: "bank",
      emoji: "\u{1F3E6}",
      text: "Give it to a bank to keep a record of it",
      coach:
        "A bank helps keep money safe and records everything that happens to it — so you always know your total.",
    },
  ] satisfies SafetyOption[],
  summaryCoach:
    "Nice thinking! Banks help with two big things: keeping money safe and keeping a clear record of what happens to it.",
  bigIdea:
    "Banks were created to help people trust that their money is safe and recorded properly.",
};

/* ------------------------------------------------------------------ */
/* Screen 3 — Cash vs Digital (Worksheet 1)                            */
/* ------------------------------------------------------------------ */

export type CashDigitalStatement = {
  id: string;
  text: string;
  answer: "cash" | "digital";
  hint: string;
  /** logged when the child gets this one wrong */
  misconception?: string;
};

export const cashDigital = {
  eyebrow: "Cash vs Digital",
  prompt: "Is this about cash or digital money?",
  statements: [
    {
      id: "see-hold",
      text: "You can see and hold it",
      answer: "cash",
      hint: "Coins and notes are things you can actually touch — that’s cash.",
    },
    {
      id: "count-yourself",
      text: "You count it yourself",
      answer: "cash",
      hint: "Think of a piggy bank — with cash, you do the counting yourself.",
    },
    {
      id: "person-to-person",
      text: "It’s passed directly from person to person",
      answer: "cash",
      hint: "Cash moves hand to hand — like paying at a market stall.",
    },
    {
      id: "physical",
      text: "Money is physical — coins and notes",
      answer: "cash",
      hint: "Coins and notes are physical money — that’s cash.",
    },
    {
      id: "cant-hold",
      text: "You can’t see or hold it",
      answer: "digital",
      hint: "Digital money is still real money — it’s just stored as numbers, so you can’t hold it.",
      misconception: "Digital money is not real money",
    },
    {
      id: "bank-tracks",
      text: "The bank keeps track for you",
      answer: "digital",
      hint: "With digital money, the bank does the record-keeping for you.",
    },
    {
      id: "auto-update",
      text: "Your balance updates automatically when you spend or receive money",
      answer: "digital",
      hint: "That’s digital — the bank updates your balance the moment money moves.",
    },
    {
      id: "check-app",
      text: "You check your balance on an app, website, or cash machine",
      answer: "digital",
      hint: "Apps and cash machines show the bank’s digital record of your money.",
    },
    {
      id: "numbers",
      text: "Money is stored as numbers in bank records",
      answer: "digital",
      hint: "Digital money lives as numbers in the bank’s records — still real, just not in your pocket.",
      misconception: "Digital money is not real money",
    },
  ] satisfies CashDigitalStatement[],
  correctLines: [
    "Exactly! Cash is physical money you can see and hold.",
    "Spot on — that’s how digital money works.",
    "Nice one! You really know your money.",
    "Correct — great sorting!",
  ],
  wrongIntro: "Close!",
  endCoach: {
    high: "Brilliant sorting! You spotted that digital money is still real money — the bank just keeps the record for you.",
    mid: "Good work! Remember: digital money is still real money — it’s just recorded as numbers rather than held as coins or notes.",
    low: "That’s a common mix-up! Digital money is still real money — it’s just stored and tracked differently. Let’s see it in action next.",
  },
};

/* ------------------------------------------------------------------ */
/* Screen 4 — Transaction Tracker (the centrepiece game)               */
/* ------------------------------------------------------------------ */

export type MissionTransaction = {
  id: string;
  emoji: string;
  title: string;
  description: string;
  /** integer pence; positive = money in, negative = money out */
  amountPence: number;
};

export const transactionTracker = {
  eyebrow: "Transaction Tracker",
  openingTitle: "Your account is open",
  openingBody:
    "Imagine your account starts with £80. Money will move in and out — your job is to spot which way it goes. The bank keeps the record!",
  startingBalancePence: 8000,
  question: "Does your balance go up or down?",
  transactions: [
    {
      id: "pocket-money",
      emoji: "\u{1FA99}",
      title: "Pocket money day",
      description: "It’s pocket money day — collect as you pass!",
      amountPence: 900,
    },
    {
      id: "cake-sale",
      emoji: "\u{1F9C1}",
      title: "Cake sale success",
      description: "Your cakes sold out at the school cake sale!",
      amountPence: 2550,
    },
    {
      id: "cinema",
      emoji: "\u{1F3AC}",
      title: "Cinema time",
      description: "You paid for a cinema ticket.",
      amountPence: -920,
    },
    {
      id: "donation",
      emoji: "\u{1F49D}",
      title: "Kind donation",
      description: "You gave to a charity you care about.",
      amountPence: -1000,
    },
    {
      id: "lucky-winner",
      emoji: "\u{1F3C6}",
      title: "Lucky winner",
      description: "You won a prize in a competition!",
      amountPence: 5000,
    },
    {
      id: "page-turner",
      emoji: "\u{1F4DA}",
      title: "Page turner",
      description: "You bought a brilliant new book.",
      amountPence: -680,
    },
    {
      id: "snack-attack",
      emoji: "\u{1F37F}",
      title: "Snack attack",
      description: "Snacks with friends after school.",
      amountPence: -710,
    },
    {
      id: "helping-out",
      emoji: "\u{1F9FD}",
      title: "Helping out",
      description: "You earned money washing a neighbour’s car.",
      amountPence: 1000,
    },
    {
      id: "getting-around",
      emoji: "\u{1F68C}",
      title: "Getting around",
      description: "You paid the bus fare into town.",
      amountPence: -350,
    },
    {
      id: "level-up",
      emoji: "\u{1F3AE}",
      title: "Level up",
      description: "You bought a new game level pack.",
      amountPence: -1490,
    },
  ] satisfies MissionTransaction[],
  correctIn: "Correct — money came in, so your balance goes up.",
  correctOut: "Correct — money went out, so your balance goes down.",
  wrongIn:
    "Not quite. A plus sign means money came in, so we add it to the balance.",
  wrongOut:
    "Not quite. A minus sign means money went out, so we take it away from the balance.",
  endTitle: "Bank Statement Day",
  /** 8000 + sum of amounts = 12300 */
  finalBalancePence: 12300,
  endCoach:
    "Banks help by recording every transaction and updating your balance — automatically, every time.",
};

/* ------------------------------------------------------------------ */
/* Screen 5 — Bank Ready Check (Worksheet 2)                           */
/* ------------------------------------------------------------------ */

export const bankReady = {
  eyebrow: "Bank Ready Check",
  intro: "Four quick questions to earn your badges. Ready?",
  q1: {
    question: "What does a bank do? Select all that apply.",
    options: [
      {
        id: "track",
        text: "Keeps track of how much money you have",
        correct: true,
      },
      { id: "safe", text: "Helps keep money safe", correct: true },
      {
        id: "clear",
        text: "Shows your money clearly in one place",
        correct: true,
      },
      {
        id: "tells",
        text: "Tells you what to spend your money on",
        correct: false,
      },
    ],
    coachCorrect:
      "Exactly! Banks keep money safe, tracked, and clear — but what you spend it on is always your choice.",
    coachWrong:
      "Almost! Banks keep money safe, tracked, and clear — but they never tell you what to spend it on. That’s your choice.",
  },
  q2: {
    question: "Why is it important to keep passwords safe?",
    options: [
      {
        id: "stops",
        text: "It stops other people using your money",
        correct: true,
      },
      { id: "faster", text: "It makes your money grow faster", correct: false },
      { id: "nicer", text: "It makes the app look nicer", correct: false },
    ],
    coachCorrect:
      "Spot on. Passwords protect your money — only you (and a trusted adult) should know them.",
    coachWrong:
      "Not quite. Passwords keep your money safe by stopping other people from using it.",
  },
  q3: {
    question: "Complete the sentence:",
    sentenceBefore: "Your ",
    sentenceAfter: " shows how much money you have.",
    options: ["password", "balance", "address"],
    answer: "balance",
    coachCorrect:
      "Yes! Your balance is the total in your account — and the bank keeps it up to date for you.",
    coachWrong:
      "Not quite — it’s your balance that shows how much money you have. The bank updates it automatically.",
  },
  q4: {
    question: "What could a bank account help you save for?",
    placeholder: "A bike, a trip, a rainy day…",
    hint: "There’s no wrong answer — dream big!",
    coachReply:
      "That’s a brilliant goal! A bank account helps you watch your savings grow towards it, one step at a time.",
  },
  endTitle: "You’re bank ready!",
  endBody:
    "Good news — young people can have junior bank accounts. A trusted adult can help you open one.",
  badges: [
    { id: "safety", emoji: "\u{1F6E1}️", label: "Money Safety" },
    { id: "digital", emoji: "\u{1F4F1}", label: "Digital Money" },
    { id: "tracker", emoji: "\u{1F4CA}", label: "Balance Tracker" },
    { id: "smart", emoji: "\u{1F3E6}", label: "Smart Banking" },
  ],
};

/* ------------------------------------------------------------------ */
/* Screen 6 — Parent Recap (Parent Guide)                              */
/* ------------------------------------------------------------------ */

export const parentRecap = {
  chip: "For grown-ups",
  title: "Parent recap",
  missionLine: "Jamie completed: What is a bank and why does it matter?",
  learned: [
    "Jamie learned how banks keep money safe and organised",
    "Jamie practised sorting cash and digital money",
    "Jamie tracked money in and out using a balance",
    "Jamie completed a Bank Ready Check",
  ],
  startersTitle: "Keep the conversation going",
  starters: [
    "Why do you think most people keep their money in a bank?",
    "What’s the difference between cash and digital money?",
    "Where would you rather keep your money? Why?",
    "How many times do you think we use digital money in one day?",
  ],
  misconceptionIntro: "Worth a chat:",
  misconceptionBody:
    "This came up during the mission — a lovely opening for a conversation, not a mark against Jamie. The starters below can help.",
  note: "Tip: keep it hypothetical and fun — the mission uses “imagine if…” scenarios rather than real family finances.",
  cta: "Continue learning at home",
};

/* ------------------------------------------------------------------ */
/* Screen 7 — Monzo Insight Dashboard (demo view)                      */
/* ------------------------------------------------------------------ */

export const insights = {
  chip: "Monzo demo view",
  title: "Monzo learning insights",
  subtitle: "Anonymised engagement across families this month",
  metrics: [
    { value: "84%", label: "completed the mission" },
    { value: "71%", label: "correctly understood cash vs digital" },
    { value: "63%", label: "answered balance questions correctly first time" },
    { value: "48%", label: "opened the parent recap" },
  ],
  misconception: {
    label: "Most common misconception",
    text: "“Digital money is not real money”",
  },
  nextMission: {
    label: "Recommended next mission",
    text: "Saving for something important",
  },
  nestifiNote:
    "NestiFi helps Monzo understand which money concepts families are engaging with — while avoiding sensitive questions about real household finances.",
  modulesTitle: "Next recommended modules",
  modules: [
    "Saving for a goal",
    "First card, first account",
    "Safe spending online",
    "Subscriptions and recurring payments",
    "Fraud and scam awareness",
    "Understanding interest",
    "Family money goals",
  ],
};
