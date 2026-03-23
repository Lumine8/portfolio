export const projects = [
  // =========================
  // 🔐 SECUADR
  // =========================
  {
    slug: "secuadr",
    tag: "ADAPTIVE AUTH SYSTEM",

    title: "Authentication that",
    highlight: "thinks like you do",

    description:
      "A behavioural authentication system combining gesture input, representation-level drift detection, and adaptive trust control for continuous identity verification.",

    badges: ["RLFS", "S-ADR", "Behavioral AI"],

    github: "https://github.com/Lumine8/SecuADR",

    problem:
      "Authentication systems are static — once verified, users are trusted indefinitely. This makes them vulnerable to session hijacking, replay attacks, and behavioural anomalies.",

    solution:
      "SecuADR introduces continuous authentication by monitoring behavioural patterns such as gesture dynamics. Using RLFS and S-ADR, the system dynamically evaluates trust instead of relying on a single login event.",

    why: "Security systems should adapt to user behaviour in real time. SecuADR shifts authentication from a binary gate into a continuous, intelligent process.",

    architecture: [
      {
        tag: "INPUT",
        title: "Gesture Signal",
        desc: "User interaction patterns",
        details:
          "Captures motion, timing, and spatial gesture data from touch input as behavioural signals.",
      },
      {
        tag: "REPRESENTATION",
        title: "RLFS Layer",
        desc: "Detects behavioural drift",
        details:
          "Monitors changes in user behaviour using representation-level drift detection.",
      },
      {
        tag: "CONTROL",
        title: "S-ADR Engine",
        desc: "Adaptive trust response",
        details:
          "Adjusts authentication confidence dynamically based on RLFS stability.",
      },
      {
        tag: "OUTPUT",
        title: "Auth Decision",
        desc: "Allow, degrade, or reject",
        details:
          "Produces real-time authentication outcomes based on system confidence.",
      },
    ],

    details: [
      "Gesture-based fallback authentication",
      "Continuous behavioural verification",
      "Adaptive trust scoring",
      "Drift-aware security response",
    ],

    timeline: [
      { title: "Idea", desc: "Rethought authentication as continuous process" },
      { title: "Prototype", desc: "Built gesture-based login system" },
      { title: "AI Layer", desc: "Integrated RLFS + S-ADR" },
      { title: "System Design", desc: "Expanded into full auth framework" },
    ],

    tech: ["React Native", "Node.js", "MongoDB"],

    preview: { type: "secuadr", rings: true, terminal: true },
  },

  // =========================
  // 📊 ARBITRIX
  // =========================
  {
    slug: "arbitrix",
    tag: "ADAPTIVE TRADING SYSTEM",

    title: "Markets as a",
    highlight: "learning environment",

    description:
      "A paper-trading system for NSE stocks combining entropy analysis, representation drift detection, and adaptive decision control.",

    badges: ["PIEC", "RLFS", "S-ADR"],

    github: "https://github.com/Lumine8/Arbitrix",

    problem:
      "Markets are chaotic and non-stationary, yet most trading systems assume stability. This leads to overfitting and failure under changing conditions.",

    solution:
      "Arbitrix evaluates not just signals, but whether the system should trust those signals. It integrates entropy (PIEC), drift detection (RLFS), and adaptive control (S-ADR).",

    why: "In uncertain environments, knowing when not to act is more important than acting correctly.",

    architecture: [
      {
        tag: "DATA",
        title: "Market Feed",
        desc: "Real-time + historical data",
        details:
          "Fetches NSE data via backend proxy and processes price signals.",
      },
      {
        tag: "ANALYSIS",
        title: "Signal Engine",
        desc: "TA + entropy modeling",
        details: "Combines RSI, MACD, EMA, Bollinger Bands with PIEC entropy.",
      },
      {
        tag: "CONTROL",
        title: "Decision Layer",
        desc: "Adaptive execution",
        details: "Uses RLFS + S-ADR to determine trade size or rejection.",
      },
      {
        tag: "EXECUTION",
        title: "Trading System",
        desc: "Paper trading + AI reasoning",
        details: "Executes trades with AI explanations and logs performance.",
      },
    ],

    details: [
      "Entropy-aware trading signals",
      "Drift-based reliability scoring",
      "Adaptive position sizing",
      "AI-assisted trade explanations",
    ],

    timeline: [
      { title: "Concept", desc: "Explored RL + markets" },
      { title: "System", desc: "Built simulation + TA engine" },
      { title: "PIEC Integration", desc: "Added entropy modeling" },
      { title: "Refinement", desc: "Improved robustness + modularity" },
    ],

    tech: ["React", "Node.js", "MongoDB"],

    preview: { type: "arbitrix" },
  },

  // =========================
  // 🧠 PIEC
  // =========================
  {
    slug: "piec",
    tag: "CONSENSUS RESEARCH",

    title: "Consensus from",
    highlight: "physical entropy",

    description:
      "A decentralized consensus mechanism using real-world entropy and integrity-aware validation instead of digital scarcity.",

    badges: ["Consensus", "Entropy", "RLFS", "S-ADR"],

    github: "https://github.com/Lumine8/sadrmind-labs",
    paper: "/PIEC_paper_v1.docx",

    problem:
      "Consensus systems rely on artificial scarcity (compute or capital), leading to inefficiency and centralization.",

    solution:
      "PIEC uses physical-world entropy as a resource and validates it using RLFS and S-ADR before participating in consensus.",

    why: "Consensus should be grounded in reality, not artificial constraints.",

    architecture: [
      {
        tag: "SENSOR",
        title: "Entropy Source",
        desc: "Crowd dynamics",
        details: "Extracts entropy from real-world motion patterns.",
      },
      {
        tag: "REPRESENTATION",
        title: "RLFS",
        desc: "Integrity validation",
        details: "Detects instability or manipulation in signals.",
      },
      {
        tag: "CONTROL",
        title: "S-ADR",
        desc: "Adaptive participation",
        details: "Adjusts node contribution dynamically.",
      },
      {
        tag: "CONSENSUS",
        title: "BFT Layer",
        desc: "Final agreement",
        details: "Aggregates nodes using weighted entropy scores.",
      },
    ],

    details: [
      "Physical entropy-based consensus",
      "Byzantine fault tolerance",
      "Adaptive node participation",
      "Adversarial resistance",
    ],

    timeline: [
      { title: "Idea", desc: "Entropy as consensus resource" },
      { title: "Model", desc: "Defined RLFS + S-ADR" },
      { title: "Paper", desc: "Formalized system" },
      { title: "Prototype", desc: "Built pipeline" },
    ],

    tech: ["Python", "OpenCV", "YOLO", "PyTorch"],

    preview: { type: "piec" },
  },

  // =========================
  // 🎮 SUDOKU SHIFT
  // =========================
  {
    slug: "sudoku-shift",
    tag: "INTERACTIVE SYSTEM",

    title: "Sudoku.",
    highlight: "Reimagined.",

    description:
      "A competitive puzzle system that transforms Sudoku into a dynamic, strategy-driven environment.",

    badges: ["Game Systems", "AI", "Simulation"],

    github: "https://github.com/Lumine8/sudoku-shift",

    problem:
      "Traditional puzzle games lack adaptability and competitive depth.",

    solution:
      "Introduces chaos mechanics, abilities, and AI opponents to create dynamic gameplay.",

    why: "Deterministic systems can become complex when layered with interaction rules.",

    architecture: [
      {
        tag: "CORE",
        title: "Puzzle Engine",
        desc: "Sudoku logic",
        details: "Handles deterministic puzzle generation and solving.",
      },
      {
        tag: "SYSTEM",
        title: "Ability Engine",
        desc: "Player actions",
        details: "Adds strategic depth via abilities.",
      },
      {
        tag: "CHAOS",
        title: "Event System",
        desc: "Game modifiers",
        details: "Introduces unpredictability.",
      },
      {
        tag: "AI",
        title: "Opponent Logic",
        desc: "Adaptive agents",
        details: "Simulates competitive gameplay.",
      },
    ],

    details: [
      "Ability-based gameplay",
      "Chaos event system",
      "AI opponents",
      "Replay system",
    ],

    timeline: [
      { title: "Idea", desc: "Make Sudoku competitive" },
      { title: "Engine", desc: "Built core logic" },
      { title: "Systems", desc: "Added abilities + chaos" },
      { title: "AI", desc: "Implemented opponents" },
    ],

    tech: ["React"],

    preview: { type: "sudoku" },
  },
];
