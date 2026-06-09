import { useState } from "react";

const phases = [
  {
    id: "phase0", label: "Phase 0", sublabel: "Pre-College", duration: "2 Months",
    color: "#22D3EE", bg: "rgba(34,211,238,0.08)", border: "rgba(34,211,238,0.25)",
    icon: "🚀", tagline: "Before Day 1 — Start TODAY", schedule: "4–6 hrs/day",
    goal: "Build Python fluency, set up your dev environment, and push your first GitHub commits. Walk into college already ahead of 99% of your batch.",
    topics: [
      {
        name: "Python Fundamentals", weeks: "Weeks 1–3",
        skills: ["Variables, Loops, Functions", "Lists, Dicts, Sets, Tuples", "File I/O + Error Handling", "Basic OOP concepts"],
        resources: [
          { name: "CS50P — Python (Harvard, 100% Free)", url: "https://cs50.harvard.edu/python/2022/", tag: "BEST" },
          { name: "freeCodeCamp — Scientific Computing with Python", url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/", tag: "FREE" },
          { name: "Automate the Boring Stuff (Free Online Book)", url: "https://automatetheboringstuff.com/", tag: "BOOK" },
          { name: "Python.org Official Tutorial (Free Docs)", url: "https://docs.python.org/3/tutorial/", tag: "DOCS" }
        ]
      },
      {
        name: "Dev Environment + Git", weeks: "Weeks 3–5",
        skills: ["Linux / WSL2 terminal basics", "VS Code setup + extensions", "Git: clone, add, commit, push, PR", "GitHub profile setup + first repo"],
        resources: [
          { name: "MIT — The Missing Semester of CS Education", url: "https://missing.csail.mit.edu/", tag: "BEST" },
          { name: "Git & GitHub Crash Course (Traversy Media, YouTube)", url: "https://www.youtube.com/watch?v=SWYqp7iY_Tc", tag: "VIDEO" },
          { name: "The Odin Project — Foundations Path (Free)", url: "https://www.theodinproject.com/paths/foundations", tag: "FREE" }
        ]
      },
      {
        name: "CS Foundations + Web Basics", weeks: "Weeks 5–8",
        skills: ["How computers work (binary, memory, pointers)", "Algorithm intuition", "HTML + CSS basics", "Problem-solving mindset"],
        resources: [
          { name: "CS50x — Week 0 to 5 (Harvard, Free)", url: "https://cs50.harvard.edu/x/", tag: "BEST" },
          { name: "Crash Course Computer Science (YouTube, 40 episodes)", url: "https://www.youtube.com/playlist?list=PL8dPuuaLjXtNlUrzyH5r6jN9ulIgZBpdo", tag: "VIDEO" },
          { name: "freeCodeCamp — Responsive Web Design (Free)", url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/", tag: "FREE" }
        ]
      }
    ],
    projects: [
      "CLI Calculator — handle edge cases, not just basic math",
      "Word / Number guessing game with file-based high score tracking",
      "Personal profile page in HTML/CSS — deployed live on GitHub Pages",
      "Your GitHub profile README with a learning goals section"
    ],
    leetcode: "Start with 10–15 LeetCode Easy: Arrays (Two Sum, Best Time to Buy Stock) + Strings (Valid Anagram, Reverse String). Don't overthink. Just try, fail, look at hints, understand.",
    tip: "Your GitHub IS your resume for the next 4 years. Every single line of code you write goes on GitHub — starting today. Recruiters at MAANG companies literally scroll your commit history and check your contribution graph. Start building that graph NOW."
  },
  {
    id: "year1", label: "Year 1", sublabel: "CS Foundations", duration: "12 Months",
    color: "#60A5FA", bg: "rgba(96,165,250,0.08)", border: "rgba(96,165,250,0.25)",
    icon: "📐", tagline: "Semester 1–2 · Build the Bedrock", schedule: "3–4 hrs/day",
    goal: "Master programming from first principles. Learn the essential math, core algorithms, and build your first real projects. While classmates struggle with syntax, you'll be solving LeetCode problems.",
    topics: [
      {
        name: "Semester 1: Programming + Core Math", weeks: "Months 1–6",
        skills: ["C Programming (for systems intuition)", "Python OOP mastery", "Discrete Mathematics (logic, sets, graphs)", "Calculus basics (limits, derivatives, integrals)", "Data Structures: Arrays, Linked Lists, Stacks, Queues"],
        resources: [
          { name: "CS50x — Full Course (Harvard, Free)", url: "https://cs50.harvard.edu/x/", tag: "BEST" },
          { name: "MIT 6.0001 — Intro to CS with Python (Free OCW)", url: "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/", tag: "MIT" },
          { name: "3Blue1Brown — Essence of Calculus (YouTube, Free)", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr", tag: "VIDEO" },
          { name: "Khan Academy — Discrete Mathematics (Free)", url: "https://www.khanacademy.org/computing/ap-computer-science-principles", tag: "FREE" },
          { name: "Jenny's Lectures — DSA Playlist (YouTube, Free)", url: "https://www.youtube.com/c/JennyslecturesCSITNETJRF", tag: "VIDEO" }
        ]
      },
      {
        name: "Semester 2: Algorithms + Web + SQL", weeks: "Months 7–12",
        skills: ["Sorting algorithms (Merge, Quick, Heap)", "Recursion + Backtracking intro", "Linear Algebra (vectors, matrices, transformations)", "Probability & statistics basics", "SQL: SELECT, JOINs, GROUP BY, subqueries", "HTML + CSS + JavaScript DOM manipulation"],
        resources: [
          { name: "Abdul Bari — Algorithms Playlist (YouTube, Must Watch)", url: "https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O", tag: "BEST" },
          { name: "3Blue1Brown — Essence of Linear Algebra (YouTube)", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", tag: "VIDEO" },
          { name: "The Odin Project — Full Stack Path (Free)", url: "https://www.theodinproject.com/paths/full-stack-javascript", tag: "FREE" },
          { name: "SQLZoo — Interactive SQL Practice (Free)", url: "https://sqlzoo.net/", tag: "FREE" },
          { name: "CS61B — Data Structures, UC Berkeley (Free)", url: "https://sp21.datastructur.es/", tag: "FREE" }
        ]
      }
    ],
    projects: [
      "Student grade tracker with file-based storage (Python + CLI)",
      "Personal website with your projects listed — live on GitHub Pages",
      "Sorting algorithm visualizer (JavaScript canvas or Python tkinter)",
      "Library book manager with SQLite (search, add, remove, borrow)"
    ],
    leetcode: "Target: 50 Easy problems by Year 1 end. Focus: Arrays, Strings, Linked Lists, Basic Recursion. Use the LeetCode Top Interview 150 list to know which ones matter.",
    tip: "A common mistake: grinding LeetCode without learning CS theory. Do BOTH simultaneously. Theory makes you faster at patterns; LeetCode makes theory concrete. 30 min theory + 30 min LeetCode daily beats 2 hours of just one."
  },
  {
    id: "year2", label: "Year 2", sublabel: "Core CS Depth", duration: "12 Months",
    color: "#A78BFA", bg: "rgba(167,139,250,0.08)", border: "rgba(167,139,250,0.25)",
    icon: "⚙️", tagline: "Semester 3–4 · Go Deep + Build Real", schedule: "3–5 hrs/day",
    goal: "Master the core CS subjects MAANG actually tests: Advanced DSA, OS, Networks, DBMS. Build your first production-grade full-stack app and make your first open-source contribution.",
    topics: [
      {
        name: "Semester 3: Advanced DSA + Core CS", weeks: "Months 13–18",
        skills: ["Trees: BST, AVL, N-ary, Segment Trees", "Graphs: BFS, DFS, Dijkstra, Bellman-Ford, Topological Sort", "Heaps + Priority Queues", "Tries, Hashing advanced", "Operating Systems: Processes, Threads, Memory Management, Deadlocks", "Computer Networks: TCP/IP, HTTP/2/3, DNS, OSI model, Sockets"],
        resources: [
          { name: "Striver's A2Z DSA Sheet (Best DSA Resource Online)", url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", tag: "BEST" },
          { name: "NeetCode 150 — LeetCode Patterns (YouTube + Free Site)", url: "https://neetcode.io/", tag: "BEST" },
          { name: "OSTEP — Operating Systems: Three Easy Pieces (Free Book)", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", tag: "BOOK" },
          { name: "Neso Academy — OS + Computer Networks Playlists (YouTube)", url: "https://www.youtube.com/@nesoacademy", tag: "VIDEO" },
          { name: "Hussein Nasser — Backend Engineering Fundamentals (YouTube)", url: "https://www.youtube.com/@hnasr", tag: "VIDEO" },
          { name: "Roadmap.sh — Backend Developer Path (Free)", url: "https://roadmap.sh/backend", tag: "FREE" }
        ]
      },
      {
        name: "Semester 4: DBMS + System Design + Full Stack", weeks: "Months 19–24",
        skills: ["DBMS: Normalization, Indexing, Transactions, ACID", "PostgreSQL + MongoDB hands-on", "Redis (caching + sessions)", "System Design intro: LB, caching, DB sharding, CDNs", "React + Node.js or Python FastAPI", "Docker fundamentals"],
        resources: [
          { name: "CMU 15-445 — Databases by Andy Pavlo (YouTube, Free)", url: "https://www.youtube.com/@CMUDatabaseGroup", tag: "BEST" },
          { name: "Gaurav Sen — System Design Playlist (YouTube, Free)", url: "https://www.youtube.com/@gkcs", tag: "BEST" },
          { name: "Full Stack Open — University of Helsinki (Free!)", url: "https://fullstackopen.com/en/", tag: "FREE" },
          { name: "ByteByteGo Blog — System Design Deep Dives (Free)", url: "https://blog.bytebytego.com/", tag: "FREE" },
          { name: "Neso Academy — DBMS Full Playlist (YouTube)", url: "https://www.youtube.com/@nesoacademy", tag: "VIDEO" },
          { name: "Docker Official Get Started (Free Docs)", url: "https://docs.docker.com/get-started/", tag: "DOCS" }
        ]
      }
    ],
    projects: [
      "Full-stack social media / task manager (React + Node/FastAPI + PostgreSQL + deployed)",
      "REST API with JWT auth, Redis caching, rate limiting — with unit tests written",
      "CLI tool published on npm or PyPI — real users, real package, real README",
      "FIRST open-source PR merged into a real GitHub repository (not a toy project)"
    ],
    leetcode: "Target: 150 total problems (50 Easy + 80 Medium + 20 Hard). Learn patterns: Sliding Window, Two Pointers, BFS/DFS, Binary Search, DP Intro. Use Striver's A2Z + NeetCode 150.",
    tip: "System Design is EQUALLY important as DSA for MAANG. Don't treat it as a Year 4 topic. Watch 2 Gaurav Sen system design videos every week starting now. By Year 4 you'll have watched 200+ — you'll think in systems naturally, and it will show in every interview."
  },
  {
    id: "year3", label: "Year 3", sublabel: "AI/ML + Agents", duration: "12 Months",
    color: "#F472B6", bg: "rgba(244,114,182,0.08)", border: "rgba(244,114,182,0.25)",
    icon: "🤖", tagline: "Semester 5–6 · Enter the AI Era", schedule: "4–6 hrs/day + Internship hunt",
    goal: "Become dangerous with ML, Deep Learning, GenAI, and Agents. This separates modern engineers from the rest. Build a real AI product used by actual people. Land your first internship.",
    topics: [
      {
        name: "Semester 5: Machine Learning + Cloud", weeks: "Months 25–30",
        skills: ["ML fundamentals: Regression, Classification, Clustering, Ensembles", "NumPy, Pandas, Matplotlib, Seaborn mastery", "Scikit-learn full pipeline", "Feature engineering + model evaluation (cross-val, ROC, F1)", "AWS Free Tier: EC2, S3, Lambda, RDS", "MLOps basics: model versioning, serving, monitoring"],
        resources: [
          { name: "Stanford CS229 — ML by Andrew Ng (YouTube, Free)", url: "https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU", tag: "BEST" },
          { name: "fast.ai — Practical Deep Learning for Coders (Free)", url: "https://course.fast.ai/", tag: "BEST" },
          { name: "Kaggle Learn — Python, ML, DL Micro-Courses (Free)", url: "https://www.kaggle.com/learn", tag: "FREE" },
          { name: "StatQuest — ML Concepts Visualized (YouTube)", url: "https://www.youtube.com/@statquest", tag: "VIDEO" },
          { name: "Made With ML — MLOps Guide (Free)", url: "https://madewithml.com/", tag: "FREE" },
          { name: "Google ML Crash Course (Free)", url: "https://developers.google.com/machine-learning/crash-course", tag: "FREE" }
        ]
      },
      {
        name: "Semester 6: Deep Learning + GenAI + Agents", weeks: "Months 31–36",
        skills: ["Neural Networks from scratch (backprop, gradient descent)", "CNNs, RNNs, Transformers (attention mechanisms)", "LLM APIs: OpenAI, Anthropic Claude, Google Gemini", "RAG (Retrieval-Augmented Generation) full pipeline", "AI Agents: LangChain, LangGraph, CrewAI, AutoGen", "Vector databases: ChromaDB, Pinecone, Weaviate", "Prompt engineering + fine-tuning basics"],
        resources: [
          { name: "Andrej Karpathy — Neural Networks: Zero to Hero (YouTube)", url: "https://www.youtube.com/@AndrejKarpathy", tag: "BEST" },
          { name: "Hugging Face NLP Course (Free, Official)", url: "https://huggingface.co/learn/nlp-course/chapter1/1", tag: "BEST" },
          { name: "DeepLearning.AI Short Courses — Most Are Free", url: "https://www.deeplearning.ai/short-courses/", tag: "FREE" },
          { name: "LangChain Official Tutorials (Free Docs)", url: "https://python.langchain.com/docs/tutorials/", tag: "FREE" },
          { name: "Microsoft — AI Agents for Beginners (GitHub, Free)", url: "https://github.com/microsoft/ai-agents-for-beginners", tag: "FREE" },
          { name: "Stanford CS224N — NLP with Deep Learning (Free OCW)", url: "https://web.stanford.edu/class/cs224n/", tag: "STANFORD" }
        ]
      }
    ],
    projects: [
      "RAG chatbot over custom documents — deployed publicly with real users (LangChain + vector DB + FastAPI + cloud)",
      "Autonomous AI Agent that browses the web and completes multi-step tasks (LangGraph or CrewAI)",
      "End-to-end ML pipeline: raw data → model training → FastAPI endpoint → deployed on AWS",
      "Kaggle competition entry — aim for top 30% to prove ML capability on real data",
      "Significant contribution merged into a popular open-source AI repo (HuggingFace, LangChain, etc.)"
    ],
    leetcode: "Target: 250+ total. Start tackling Hard problems. Do Google, Amazon, Meta company-specific question sets on LeetCode. Do 1 Codeforces round per week for speed.",
    tip: "ONE deployed AI project used by 100+ real people beats 10 plain web apps on any resume. This is the AI era. Build something that solves a real problem, make it public, write a blog post explaining how you built it. THIS is how a student from any college leapfrogs IIT graduates."
  },
  {
    id: "year4", label: "Year 4", sublabel: "MAANG Ready", duration: "12 Months",
    color: "#FBBF24", bg: "rgba(251,191,36,0.08)", border: "rgba(251,191,36,0.25)",
    icon: "🎯", tagline: "Semester 7–8 · Execute & Land the Job", schedule: "5–7 hrs/day on prep",
    goal: "3 years of hard work pays off here. Intensify DSA, master system design at true scale, tell your story powerfully. Apply broadly. Goal: 3–5 MAANG-level offers to choose from.",
    topics: [
      {
        name: "Semester 7: Intensive Interview Preparation", weeks: "Months 37–42",
        skills: ["300–500 LeetCode problems solved total", "System design at scale: Netflix, WhatsApp, Uber, Twitter, YouTube", "Behavioral: STAR method + 20 key stories prepared", "Resume + GitHub + LinkedIn fully polished", "Referral outreach strategy (warm intros, not cold begging)", "Instant time/space complexity analysis"],
        resources: [
          { name: "NeetCode 300 — YouTube Explanations + Free Practice", url: "https://neetcode.io/practice", tag: "BEST" },
          { name: "LeetCode — Top 150 Interview Questions (Free)", url: "https://leetcode.com/studyplan/top-interview-150/", tag: "FREE" },
          { name: "Tech Interview Handbook — yangshun/GitHub (Free)", url: "https://github.com/yangshun/tech-interview-handbook", tag: "FREE" },
          { name: "Gaurav Sen + Tech Dummies — System Design (YouTube)", url: "https://www.youtube.com/@gkcs", tag: "VIDEO" },
          { name: "Pramp — Free Peer-to-Peer Mock Interviews", url: "https://www.pramp.com/", tag: "FREE" },
          { name: "Roadmap.sh — Software Design & Architecture (Free)", url: "https://roadmap.sh/software-design-architecture", tag: "FREE" }
        ]
      },
      {
        name: "Semester 8: Applications, Interviews, Offers", weeks: "Months 43–48",
        skills: ["Apply to 50–100 companies (not just MAANG — cast wide)", "Referral strategy through LinkedIn + alumni networks", "Run multiple interview loops in parallel", "Offer comparison, evaluation, and negotiation", "Final portfolio polish + technical blog completion"],
        resources: [
          { name: "Levels.fyi — Real Salary + Comp Data (Free)", url: "https://www.levels.fyi/", tag: "FREE" },
          { name: "Blind (TeamBlind) — Real Interview Experiences (Free)", url: "https://www.teamblind.com/", tag: "FREE" },
          { name: "Codeforces — Competitive Programming (key for Google)", url: "https://codeforces.com/", tag: "FREE" },
          { name: "interviewing.io — Anonymous Mock Interviews (limited free)", url: "https://interviewing.io/", tag: "FREE" },
          { name: "LeetCode — Company-Specific Question Sets (Free for many)", url: "https://leetcode.com/explore/interview/", tag: "FREE" }
        ]
      }
    ],
    projects: [
      "Portfolio website: 4–5 standout projects, clean design, custom domain",
      "Technical blog: 15+ articles showing deep expertise (Hashnode or Dev.to, free)",
      "At least one GitHub project with 50+ stars (proof of real-world community value)",
      "A live, maintained side project with real users — not just a demo on localhost"
    ],
    leetcode: "Target: 400–500 total. Complete all NeetCode 300. Do every company-specific top-50 list for each target company. 2–3 problems every single day — no exceptions.",
    tip: "Referrals bypass ATS filters completely. ONE referral from a current Google/Meta engineer is a 5x interview probability multiplier vs. cold applying. Build authentic LinkedIn relationships from Year 2 — comment on posts, engage genuinely, ask thoughtful questions. By Year 4, you'll know 10+ MAANG engineers personally."
  }
];

const dsaPath = [
  { phase: "Phase 0", color: "#22D3EE", topics: "Arrays, Strings", target: "15 Easy", tool: "LeetCode" },
  { phase: "Year 1", color: "#60A5FA", topics: "Linked Lists, Stacks, Queues, Sorting, Recursion", target: "50 Easy", tool: "LeetCode Top 150" },
  { phase: "Year 2", color: "#A78BFA", topics: "Trees, Graphs, Heaps, Tries, Hashing, DP Intro", target: "150 Problems", tool: "Striver's A2Z + NeetCode 150" },
  { phase: "Year 3", color: "#F472B6", topics: "Adv DP, Backtracking, Greedy, Bit Manipulation, Hard Graphs", target: "250 Problems", tool: "NeetCode 300 + Company Sets" },
  { phase: "Year 4", color: "#FBBF24", topics: "Hard problems, speed drills, edge cases, company-specific", target: "400–500 Total", tool: "Blind 75 + All Company-Specific" }
];

const tools = [
  { cat: "Editor & Shell", items: ["VS Code", "Git/GitHub", "Zsh + Oh My Zsh", "Vim basics"], when: "Phase 0" },
  { cat: "Languages", items: ["Python (primary)", "JavaScript/TypeScript", "C (systems)", "SQL"], when: "Year 1–2" },
  { cat: "Backend", items: ["FastAPI / Django", "Node.js / Express", "REST + GraphQL", "WebSockets"], when: "Year 2" },
  { cat: "Databases", items: ["PostgreSQL", "MongoDB", "Redis", "Vector DBs (Chroma)"], when: "Year 2–3" },
  { cat: "DevOps", items: ["Docker", "GitHub Actions (CI/CD)", "Nginx", "Linux sysadmin"], when: "Year 2–3" },
  { cat: "Cloud", items: ["AWS (EC2, S3, Lambda)", "GCP basics", "Vercel / Railway (free deploy)"], when: "Year 3" },
  { cat: "AI/ML Stack", items: ["PyTorch", "Scikit-learn", "HuggingFace Transformers", "LangChain"], when: "Year 3" },
  { cat: "Monitoring & Test", items: ["Postman", "pytest / Jest", "GitHub Actions", "Grafana basics"], when: "Year 3–4" }
];

const maangTips = [
  { icon: "📊", tip: "DSA is the price of entry", desc: "300+ LeetCode is not optional. There's no genius shortcut. Do 2 problems/day from Year 2 = 700+ by Year 4. Pattern recognition builds automatically." },
  { icon: "🏗️", tip: "System Design is a trainable skill", desc: "Read how WhatsApp, Netflix, Uber were really built. Draw diagrams on paper weekly. After 200 system design videos, you'll think in scalable architectures automatically." },
  { icon: "🌐", tip: "Open Source = credibility multiplier", desc: "One merged PR into React, LangChain, or Kubernetes > three internship lines on your resume. It proves you can work in massive real codebases." },
  { icon: "✍️", tip: "Write publicly to think deeply", desc: "Write 15+ technical posts on Dev.to or Hashnode. 'How I built X' and 'How Y works under the hood' posts show interviewers you think from first principles." },
  { icon: "🤝", tip: "Referrals are the cheat code", desc: "A referral from a Google/Meta engineer is a 5x interview probability boost. Connect with 5 MAANG engineers on LinkedIn weekly from Year 2 — engage genuinely, don't beg for jobs." },
  { icon: "🎓", tip: "Your college ≠ your ceiling", desc: "GitHub, LeetCode profile, live projects, and a technical blog ARE your brand. Google's recruiting team doesn't filter engineering candidates by college tier — they filter by demonstrated skill." }
];

const mathTopics = [
  { subj: "Discrete Math", why: "CS proofs, graph theory, logic — the language of algorithms", res: "Khan Academy + MIT OCW 6.042J (Free)", when: "Year 1" },
  { subj: "Calculus", why: "Backpropagation, loss optimization in ML — you need this for DL", res: "3Blue1Brown: Essence of Calculus (YouTube, Free)", when: "Year 1" },
  { subj: "Linear Algebra", why: "ML feature spaces, embeddings, neural network math, PCA", res: "3Blue1Brown: Essence of Linear Algebra (YouTube, Free)", when: "Year 1–2" },
  { subj: "Probability & Stats", why: "ML models, Bayesian reasoning, A/B testing, distributions", res: "StatQuest (YouTube) + Khan Academy (both Free)", when: "Year 2" },
  { subj: "Information Theory", why: "How LLMs work, compression, entropy, cross-entropy loss", res: "3Blue1Brown + Andrej Karpathy lectures (Free)", when: "Year 3" }
];

function tagBg(tag) {
  const map = { BEST: "#054F35", FREE: "#1A3360", VIDEO: "#3D1F7A", MIT: "#6B2A10", STANFORD: "#6B2A10", BOOK: "#3D2800", DOCS: "#1A2E18" };
  return map[tag] || "#1A3360";
}

export default function Roadmap() {
  const [activePhase, setActivePhase] = useState("phase0");
  const [tab, setTab] = useState("resources");
  const current = phases.find(p => p.id === activePhase);
  const phaseIndex = phases.findIndex(p => p.id === activePhase);

  const setPhase = (id) => { setActivePhase(id); setTab("resources"); };

  return (
    <div style={s.root}>
      {/* HERO */}
      <div style={s.hero}>
        <div style={s.badge}>THE COMPLETE 4-YEAR SELF-STUDY PLAN</div>
        <h1 style={s.h1}>From Any College to <span style={{ color: "#22D3EE" }}>MAANG</span></h1>
        <p style={s.heroSub}>
          Zero reliance on your university. ~60 free resources. Every month mapped.<br/>
          AI, Agents, System Design, DSA — everything the modern market demands.
        </p>
        <div style={s.statRow}>
          {[["~60+", "Free Resources"], ["20+", "Real Projects"], ["4", "Years Mapped"], ["0%", "Tuition Needed"]].map(([v, l]) => (
            <div key={l} style={s.statBox}><div style={s.statVal}>{v}</div><div style={s.statLbl}>{l}</div></div>
          ))}
        </div>
      </div>

      {/* PHASE NAV */}
      <div style={s.phaseBar}>
        {phases.map(p => (
          <button key={p.id} onClick={() => setPhase(p.id)} style={{
            ...s.phaseBtn,
            ...(activePhase === p.id ? { background: p.bg, borderBottomColor: p.color, color: p.color } : {})
          }}>
            <span style={{ fontSize: 20 }}>{p.icon}</span>
            <span style={{ fontWeight: 700, fontSize: 13 }}>{p.label}</span>
            <span style={{ fontSize: 10, opacity: 0.7 }}>{p.sublabel}</span>
          </button>
        ))}
      </div>

      {/* PHASE CONTENT */}
      <div style={s.main}>
        {/* Phase Banner */}
        <div style={{ ...s.phaseBanner, background: current.bg, borderColor: current.border }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, color: current.color, fontWeight: 700, letterSpacing: 2, marginBottom: 6, textTransform: "uppercase" }}>
                {current.tagline}
              </div>
              <h2 style={{ margin: "0 0 10px", fontSize: 20, fontWeight: 800, color: current.color }}>
                {current.icon} {current.label} — {current.sublabel}
              </h2>
              <p style={{ margin: 0, fontSize: 14, color: "#7A90B0", lineHeight: 1.7 }}>{current.goal}</p>
            </div>
            <div style={{ display: "flex", gap: 8, flexShrink: 0, flexWrap: "wrap" }}>
              <span style={{ ...s.chip, borderColor: current.color, color: current.color }}>{current.duration}</span>
              <span style={{ ...s.chip, borderColor: current.color, color: current.color }}>{current.schedule}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={s.tabRow}>
          {[["resources", "📚 Resources"], ["projects", "🛠 Projects"], ["dsa", "🧮 DSA Plan"], ["tip", "💡 Pro Tip"]].map(([id, lbl]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              ...s.tabBtn,
              ...(tab === id ? { color: current.color, borderBottomColor: current.color } : {})
            }}>{lbl}</button>
          ))}
        </div>

        {/* Resources Tab */}
        {tab === "resources" && (
          <div>
            {current.topics.map((topic, ti) => (
              <div key={ti} style={s.card}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 14, alignItems: "center" }}>
                  <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: current.color }}>{topic.name}</h3>
                  <span style={{ fontSize: 11, border: `1px solid ${current.color}`, borderRadius: 12, padding: "2px 10px", color: current.color, fontWeight: 600 }}>{topic.weeks}</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
                  {topic.skills.map((sk, si) => (
                    <span key={si} style={s.skillTag}>✓ {sk}</span>
                  ))}
                </div>
                <div style={s.sectionLbl}>FREE RESOURCES</div>
                {topic.resources.map((r, ri) => (
                  <a key={ri} href={r.url} target="_blank" rel="noopener noreferrer" style={s.resLink}>
                    <span style={{ ...s.resTag, background: tagBg(r.tag) }}>{r.tag}</span>
                    <span style={{ flex: 1, fontSize: 13, color: "#C8D3E8" }}>{r.name}</span>
                    <span style={{ color: "#3D5270", fontSize: 12, flexShrink: 0 }}>↗</span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Projects Tab */}
        {tab === "projects" && (
          <div style={s.card}>
            <p style={{ color: "#7A90B0", fontSize: 14, lineHeight: 1.75, marginBottom: 20 }}>
              Each project must be on GitHub with a polished README, live deployment link, and demo-able in 60 seconds. Projects are your proof of work when you have no brand-name degree to open doors.
            </p>
            {current.projects.map((proj, pi) => (
              <div key={pi} style={{ ...s.projRow, borderLeftColor: current.color }}>
                <span style={{ fontSize: 22, fontWeight: 900, color: current.color, flexShrink: 0, lineHeight: 1 }}>0{pi + 1}</span>
                <span style={{ fontSize: 14, color: "#C8D3E8", lineHeight: 1.6 }}>{proj}</span>
              </div>
            ))}
          </div>
        )}

        {/* DSA Tab */}
        {tab === "dsa" && (
          <div>
            <div style={{ ...s.card, background: current.bg, borderColor: current.border }}>
              <div style={s.sectionLbl}>THIS PHASE'S TARGET</div>
              <p style={{ margin: 0, fontSize: 15, color: "#E2E8F0", lineHeight: 1.7 }}>{current.leetcode}</p>
            </div>
            <div style={s.card}>
              <div style={s.sectionLbl}>CUMULATIVE DSA MILESTONES — ALL 4 YEARS</div>
              {dsaPath.map((d, di) => (
                <div key={di} style={{ ...s.dsaRow, opacity: di === phaseIndex ? 1 : 0.35 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: d.color, minWidth: 70, paddingTop: 2 }}>{d.phase}</div>
                  <div>
                    <div style={{ fontSize: 13, color: "#C8D3E8", fontWeight: 600 }}>{d.topics}</div>
                    <div style={{ fontSize: 12, color: "#4D6280", marginTop: 3 }}>{d.tool} → <span style={{ color: d.color }}>{d.target}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tip Tab */}
        {tab === "tip" && (
          <div style={{ ...s.card, background: current.bg, borderColor: current.border, textAlign: "center", padding: "36px 28px" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>💡</div>
            <p style={{ fontSize: 16, color: "#E2E8F0", lineHeight: 1.9, margin: 0, fontStyle: "italic" }}>{current.tip}</p>
          </div>
        )}
      </div>

      {/* TOOLS SECTION */}
      <div style={s.section}>
        <h2 style={s.secH2}>🧰 Tech Stack You Must Learn</h2>
        <div style={s.toolGrid}>
          {tools.map((t, ti) => (
            <div key={ti} style={s.toolCard}>
              <div style={{ fontWeight: 700, color: "#E2E8F0", fontSize: 13, marginBottom: 3 }}>{t.cat}</div>
              <div style={{ fontSize: 11, color: "#3D5270", marginBottom: 10 }}>Learn in: {t.when}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {t.items.map((item, ii) => <span key={ii} style={s.toolTag}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MAANG TIPS */}
      <div style={s.section}>
        <h2 style={s.secH2}>🎯 What Actually Gets You Into MAANG</h2>
        <div style={s.tipsGrid}>
          {maangTips.map((t, ti) => (
            <div key={ti} style={s.maangCard}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{t.icon}</div>
              <div style={{ fontWeight: 700, color: "#E2E8F0", fontSize: 14, marginBottom: 8 }}>{t.tip}</div>
              <div style={{ fontSize: 13, color: "#7A90B0", lineHeight: 1.65 }}>{t.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* MATH SECTION */}
      <div style={s.section}>
        <h2 style={s.secH2}>🔢 Math You Actually Need (All Free Resources)</h2>
        <div style={s.mathGrid}>
          {mathTopics.map((m, mi) => (
            <div key={mi} style={s.mathCard}>
              <div style={{ fontWeight: 700, color: "#A78BFA", fontSize: 14, marginBottom: 6 }}>{m.subj}</div>
              <div style={{ fontSize: 12, color: "#7A90B0", lineHeight: 1.6, marginBottom: 10 }}>{m.why}</div>
              <div style={{ fontSize: 11, color: "#4D6280", lineHeight: 1.5 }}>📚 {m.res}</div>
              <div style={{ fontSize: 11, color: "#3D5270", marginTop: 6, fontWeight: 700 }}>When: {m.when}</div>
            </div>
          ))}
        </div>
      </div>

      {/* YOUTUBE CHANNELS */}
      <div style={s.section}>
        <h2 style={s.secH2}>📺 YouTube Channels Worth Subscribing to Right Now</h2>
        <div style={s.channelGrid}>
          {[
            { name: "3Blue1Brown", focus: "Math (Linear Algebra, Calculus, Neural Nets)", when: "Year 1+" },
            { name: "Abdul Bari", focus: "Algorithms & Data Structures", when: "Year 1+" },
            { name: "NeetCode", focus: "LeetCode patterns explained brilliantly", when: "Year 1+" },
            { name: "Gaurav Sen", focus: "System Design at MAANG scale", when: "Year 2+" },
            { name: "Andrej Karpathy", focus: "Deep Learning from zero (BEST for AI)", when: "Year 3+" },
            { name: "Fireship", focus: "Modern tech explained fast + web dev", when: "Year 1+" },
            { name: "StatQuest", focus: "Statistics + ML concepts visualized", when: "Year 2+" },
            { name: "Traversy Media", focus: "Full stack web dev crash courses", when: "Year 1+" },
            { name: "Hussein Nasser", focus: "Backend engineering deep dives", when: "Year 2+" },
            { name: "ByteByteGo", focus: "System Design animations", when: "Year 2+" },
            { name: "Tech With Tim", focus: "Python + AI projects hands-on", when: "Year 1+" },
            { name: "sentdex", focus: "Python, ML, finance projects", when: "Year 2+" }
          ].map((ch, ci) => (
            <div key={ci} style={s.channelCard}>
              <div style={{ fontWeight: 700, color: "#60A5FA", fontSize: 13, marginBottom: 4 }}>{ch.name}</div>
              <div style={{ fontSize: 12, color: "#7A90B0", lineHeight: 1.5, marginBottom: 8 }}>{ch.focus}</div>
              <span style={{ fontSize: 11, background: "#111D2C", border: "1px solid #1E2D47", borderRadius: 4, padding: "2px 8px", color: "#4D6280" }}>Start in: {ch.when}</span>
            </div>
          ))}
        </div>
      </div>

      {/* DAILY SCHEDULE */}
      <div style={s.section}>
        <h2 style={s.secH2}>📅 Daily Schedule Template (Non-negotiable)</h2>
        <div style={s.scheduleGrid}>
          {[
            { time: "6:00 – 7:30 AM", task: "LeetCode — 1 problem minimum, understand solution deeply", color: "#22D3EE" },
            { time: "College Hours", task: "Attend classes passively. Keep a learning notebook for parallel self-study", color: "#60A5FA" },
            { time: "5:00 – 7:00 PM", task: "Main learning block: current phase course/topic", color: "#A78BFA" },
            { time: "7:00 – 9:00 PM", task: "Project work — build something real, commit to GitHub", color: "#F472B6" },
            { time: "9:00 – 10:00 PM", task: "Light review: 1 system design video or 1 concept blog post", color: "#FBBF24" },
            { time: "Weekend", task: "Longer project sessions, mock interviews, open-source contributions", color: "#10B981" }
          ].map((item, ii) => (
            <div key={ii} style={{ ...s.scheduleRow, borderLeftColor: item.color }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: item.color, marginBottom: 4 }}>{item.time}</div>
              <div style={{ fontSize: 13, color: "#C8D3E8", lineHeight: 1.5 }}>{item.task}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={s.cta}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>🔥</div>
        <h2 style={{ fontSize: 22, fontWeight: 900, color: "#FFF", margin: "0 0 14px", lineHeight: 1.2 }}>
          Your college name is not your destiny.
        </h2>
        <p style={{ fontSize: 15, color: "#7A90B0", lineHeight: 1.85, maxWidth: 560, margin: "0 auto 28px" }}>
          Every MAANG engineer you admire spent thousands of focused hours building, solving, and staying consistent when no one was watching. The gap between you and IIT graduates is 2–3 years of deliberate practice — and you have exactly that ahead. Start now.
        </p>
        <div style={s.ctaSteps}>
          {["① Install Python + VS Code today", "② Create your GitHub account", "③ Enroll in CS50P (free, 1 hour)", "④ Solve your first LeetCode Easy"].map((step, si) => (
            <div key={si} style={s.ctaStep}>{step}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

const s = {
  root: { background: "#060B12", minHeight: "100vh", fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", color: "#C8D3E8", maxWidth: 960, margin: "0 auto" },
  hero: { padding: "48px 28px 40px", textAlign: "center", borderBottom: "1px solid #111D2C" },
  badge: { display: "inline-block", background: "rgba(34,211,238,0.08)", color: "#22D3EE", border: "1px solid rgba(34,211,238,0.2)", borderRadius: 4, padding: "4px 14px", fontSize: 10, fontWeight: 700, letterSpacing: 3, marginBottom: 20, textTransform: "uppercase" },
  h1: { fontSize: "clamp(26px,5vw,48px)", fontWeight: 900, color: "#FFF", margin: "0 0 16px", letterSpacing: -1, lineHeight: 1.1 },
  heroSub: { fontSize: 15, color: "#7A90B0", lineHeight: 1.8, margin: "0 0 28px" },
  statRow: { display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" },
  statBox: { background: "#0C1520", border: "1px solid #162030", borderRadius: 8, padding: "10px 20px", textAlign: "center", minWidth: 80 },
  statVal: { fontSize: 22, fontWeight: 900, color: "#FFF" },
  statLbl: { fontSize: 11, color: "#4D6280", marginTop: 3 },
  phaseBar: { display: "flex", borderBottom: "1px solid #111D2C", overflowX: "auto", padding: "0 14px", background: "#07090F" },
  phaseBtn: { display: "flex", flexDirection: "column", alignItems: "center", gap: 3, background: "transparent", border: "none", borderBottom: "3px solid transparent", padding: "14px 16px 12px", cursor: "pointer", color: "#3D5270", transition: "all 0.2s", whiteSpace: "nowrap", minWidth: 86 },
  main: { padding: "22px 22px 0" },
  phaseBanner: { border: "1px solid", borderRadius: 12, padding: "20px 22px", marginBottom: 20 },
  chip: { border: "1px solid", borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 600 },
  tabRow: { display: "flex", borderBottom: "1px solid #111D2C", marginBottom: 20, overflowX: "auto" },
  tabBtn: { background: "none", border: "none", borderBottom: "2px solid transparent", padding: "10px 16px", cursor: "pointer", color: "#3D5270", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" },
  card: { background: "#0B1420", border: "1px solid #162030", borderRadius: 10, padding: "20px", marginBottom: 16 },
  skillTag: { background: "#111D2C", border: "1px solid #1E2D47", borderRadius: 4, padding: "4px 10px", fontSize: 12, color: "#7A90B0" },
  sectionLbl: { fontSize: 11, fontWeight: 700, color: "#3D5270", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 },
  resLink: { display: "flex", alignItems: "center", gap: 10, background: "#07090F", border: "1px solid #131F30", borderRadius: 8, padding: "10px 14px", textDecoration: "none", marginBottom: 8 },
  resTag: { padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700, flexShrink: 0, color: "#E2E8F0", whiteSpace: "nowrap" },
  projRow: { display: "flex", gap: 14, alignItems: "flex-start", borderLeft: "3px solid", background: "#07090F", borderRadius: "0 8px 8px 0", padding: "14px 16px", marginBottom: 10 },
  dsaRow: { display: "flex", gap: 16, padding: "12px 0", borderBottom: "1px solid #0E1A28", alignItems: "flex-start" },
  section: { padding: "32px 22px 0" },
  secH2: { fontSize: 18, fontWeight: 800, color: "#FFF", marginBottom: 18, paddingBottom: 12, borderBottom: "1px solid #111D2C" },
  toolGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 12 },
  toolCard: { background: "#0B1420", border: "1px solid #162030", borderRadius: 8, padding: "14px 16px" },
  toolTag: { background: "#111D2C", border: "1px solid #1E2D47", borderRadius: 4, padding: "3px 8px", fontSize: 11, color: "#7A90B0" },
  tipsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 14 },
  maangCard: { background: "#0B1420", border: "1px solid #162030", borderRadius: 10, padding: "18px" },
  mathGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 12 },
  mathCard: { background: "#0B1420", border: "1px solid #162030", borderRadius: 8, padding: "16px" },
  channelGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 12 },
  channelCard: { background: "#0B1420", border: "1px solid #162030", borderRadius: 8, padding: "14px 16px" },
  scheduleGrid: { display: "flex", flexDirection: "column", gap: 10 },
  scheduleRow: { borderLeft: "3px solid", background: "#0B1420", borderRadius: "0 8px 8px 0", padding: "14px 18px" },
  cta: { margin: "36px 22px 40px", background: "linear-gradient(135deg, #0C1E36, #09141F)", border: "1px solid #1A3050", borderRadius: 16, padding: "44px 28px", textAlign: "center" },
  ctaSteps: { display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 8 },
  ctaStep: { background: "rgba(34,211,238,0.08)", border: "1px solid rgba(34,211,238,0.2)", borderRadius: 8, padding: "8px 14px", fontSize: 12, color: "#22D3EE", fontWeight: 600 }
};