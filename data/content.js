/* =====================================================================
   SecMAS site content. Edit this file to change text on the website.
   Every visible string and every project is defined below.
   To add/remove projects: edit the `projects.items` array.
   ===================================================================== */

window.SITE_CONTENT = {

  /* ---------- META ---------- */
  meta: {
    siteTitle: "SecMAS: Security in Multi-Agent System Communication",
    description:
      "SecMAS turns opaque multi-agent communication into policy-enforced, " +
      "auditable workflows. A DTU Compute and ColleaiQ research initiative."
  },

  /* ---------- NAVIGATION ---------- */
  nav: {
    brand: "SecMAS",
    links: [
      { label: "Home",      href: "#home"     },
      { label: "Project",   href: "#secmas"   },
      { label: "Partners",  href: "#partners" },
      { label: "Theses",    href: "#projects" },
      { label: "Team",      href: "#team"     },
      { label: "Contact",   href: "#contact"  }
    ]
  },

  /* ---------- HERO ---------- */
  hero: {
    eyebrow: "NEURO-SYMBOLIC · ORCHESTRATED · AUDITABLE",
    titleStart: "Agents act.",
    titleMid: "SecMAS",
    titleAccent: "secures",
    titleEnd: "the work.",
    tagline:
      "Security at the communication layer of multi-agent systems: " +
      "enforceable trust boundaries, scoped delegation, and audit-grade " +
      "traceability for agentic AI.",
    primaryCta:  { label: "Explore the project", href: "#secmas"   },
    secondaryCta:{ label: "Master thesis topics", href: "#projects" }
  },

  /* ---------- PILLARS (Problem -> Approach -> Validation) ---------- */
  pillars: [
    {
      icon: "▲",
      title: "The Problem",
      body:
        "Untrusted content and delegated capabilities propagate across " +
        "roles, tool outputs and shared memory in multi-agent systems, " +
        "turning a single poisoned input into cascading trust failures."
    },
    {
      icon: "◇",
      title: "Our Approach",
      body:
        "An orchestrator-level communication gateway built on ColleaiQ's " +
        "neuro-symbolic logical engine. SecMAS hardens emerging " +
        "agent-to-agent standards (Google's A2A Protocol, complementary " +
        "to Anthropic's MCP for tool access) with policy-as-code routing, " +
        "scoped delegation and provenance, so the system verifiably " +
        "adheres to company policy and frameworks such as ISO 27001 and " +
        "the EU AI Act."
    },
    {
      icon: "●",
      title: "Real-World Validation",
      body:
        "Two frozen ColleaiQ cybersecurity workflows, adversarial red-team " +
        "sprints, and a reproducible benchmark harness measuring security " +
        "gains against operational overhead."
    }
  ],

  /* ---------- SECMAS PROJECT (flagship) ---------- */
  secmas: {
    label: "FEATURED INITIATIVE",
    title: "SecMAS: Security in Multi-Agent System Communication",
    period: "June 2026 to May 2027",
    partners: "DTU Compute (Cybersecurity Engineering)  ×  ColleaiQ ApS",
    intro:
      "SecMAS advances research at the intersection of protocol security, " +
      "distributed systems, and agentic AI by defining and enforcing " +
      "clear, testable security properties for communication in " +
      "multi-agent systems.",
    body: [
      "Using ColleaiQ's neuro-symbolic orchestration platform as a test " +
      "environment, the project develops a secure communication gateway " +
      "that covers identity and authentication, least-privilege " +
      "authorisation, controlled delegation with time-limited escalation, " +
      "verification of message and tool-output integrity, and strict " +
      "context isolation. The gateway extends emerging open standards for " +
      "inter-agent communication, principally Google's Agent2Agent (A2A) " +
      "Protocol, which defines Agent Cards, Tasks, Messages and Artifacts " +
      "over JSON-RPC and Server-Sent Events, and is complementary to " +
      "Anthropic's Model Context Protocol (MCP) for tool and resource " +
      "access. A2A defines the wire format and basic auth. SecMAS adds " +
      "the security semantics that the standard leaves to implementers: " +
      "provenance, intent and capability metadata on every message " +
      "exchanged between agents.",
      "Security is enforced at a clear decision boundary. Untrusted inputs " +
      "may support low-privilege analysis. Privileged actions require " +
      "explicit, policy-approved and auditable transitions. The " +
      "neuro-symbolic logical engine sits at this boundary as the " +
      "enforcement mechanism, making adherence to standards such as ISO " +
      "27001 and the EU AI Act machine-verifiable at every handoff. " +
      "Compliance defines the floor for safe agentic AI. SecMAS lifts the " +
      "ceiling by turning policy into protocol.",
      "The research validates these mechanisms through adversarial " +
      "testing on fixed cybersecurity workflows, measuring both security " +
      "outcomes (attack success, escalation and propagation depth) and " +
      "operational trade-offs (latency, throughput, accuracy). The " +
      "result is concrete prototypes, benchmarks and measurable evidence " +
      "that provide a scientific foundation for safer deployment of " +
      "agentic AI in Danish and European high-risk operational " +
      "environments."
    ],
    deliverables: [
      "Threat model for MAS communication and delegated tool use",
      "Gateway prototype at the orchestrator boundary",
      "Policy-as-code semantics for routes, scopes and escalation",
      "Reproducible benchmark harness with propagation-focused scenarios",
      "Security Evidence Pack: assumptions, scenarios, measured impact, overhead",
      "Public technical report and partner briefing material"
    ]
  },

  /* ---------- MASTER THESIS PROJECTS ---------- */
  projects: {
    eyebrow: "MASTER THESIS PROJECTS",
    title: "Build, Attack, and Measure the Communication Layer",
    intro:
      "Multi-agent systems collapse the security perimeter. When LLM " +
      "agents delegate to one another, summarise untrusted content, and " +
      "call privileged tools on behalf of users, a single poisoned input " +
      "can traverse roles and trigger high-impact actions. The thesis " +
      "projects below sit at exactly that communication layer. Each one " +
      "builds, attacks, or measures the guardrails, gateways and firewalls " +
      "that decide what gets through inside SecMAS.",
    note:
      "Each project is a 30 ECTS master thesis lasting one semester " +
      "(roughly six months). Two starting windows align with SecMAS: " +
      "June 2026 for an Autumn-semester thesis, or January 2027 for a " +
      "Spring-semester thesis. Projects are independent by default, and " +
      "several can be paired adversarially or chained when scope and " +
      "timing align.",
    items: [

      /* -------- P1 -------- */
      {
        id: "P1",
        eyebrow: "When Agents Act, Text Becomes Action",
        title: "Guardrails for Multi-Agent Communication",
        focus: "A2A Protocol · ABAC · Provenance",
        problem:
          "In a multi-agent system, an input that begins as benign " +
          "analytic context can become a privileged action through a " +
          "chain of A2A calls and intermediate summaries. Each agent has " +
          "visibility into its own immediate input and output, which " +
          "means policy decisions about the whole interaction must be " +
          "made elsewhere. Google's Agent2Agent (A2A) Protocol gives a " +
          "common wire format (Agent Cards, Tasks, Messages, Artifacts) " +
          "and a baseline auth model. Tracking what is allowed at each " +
          "handoff requires guardrails layered on top, guardrails that " +
          "see the entire agent graph, understand the role of each " +
          "agent, and follow the provenance of every A2A message.",
        workOn:
          "You design and prototype an enforceable guardrail protocol on " +
          "top of A2A: a message-level firewall and a tool-call gate that " +
          "evaluate attribute-based access control (ABAC) policies per " +
          "A2A Message and per MCP tool invocation. The protocol is " +
          "context-aware. It reads the calling agent's Agent Card and " +
          "role, the provenance of its inputs, and the privilege " +
          "required by the requested tool call, and it produces an audit " +
          "trail that a security team can replay step by step.",
        directions: [
          "Policy language design: a machine-checkable format for routes, scopes and tool capabilities, with semantics that compose under delegation",
          "Provenance tracking: propagate trust labels through summarisation, retrieval and tool outputs without exploding the context window",
          "Adversarial evaluation: build AgentDojo-style scenarios that attempt data exfiltration or privilege escalation across a multi-agent workflow",
          "Overhead measurement: quantify the latency, token and accuracy cost of enforcement against a baseline pipeline"
        ],
        learn: [
          "Threat modelling for agentic AI deployments",
          "Policy-as-code design and ABAC-style access control",
          "Adversarial evaluation of LLM agents under multi-step attack",
          "Integration with a production neuro-symbolic orchestrator"
        ],
        background:
          "Deep Learning (02456) expected. Advanced Machine Learning " +
          "(02460) preferred for students leaning into the adversarial " +
          "evaluation direction. Data Security (02239) recommended for " +
          "the policy and access-control side. Language-Based Security " +
          "(02244) helpful for the policy language design direction. " +
          "Comfort with Python, async services and at least one LLM " +
          "framework such as LangGraph or AutoGen.",
        literature: [
          "Linux Foundation AI & Data, \"Agent2Agent (A2A) Protocol Specification\", 2025 (https://a2a-protocol.org)",
          "Anthropic, \"Model Context Protocol (MCP) Specification\", 2024",
          "Debenedetti et al., \"AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents\", NeurIPS 2024",
          "Greshake et al., \"Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection\", AISec 2023",
          "Wallace et al., \"The Instruction Hierarchy: Training LLMs to Prioritize Privileged Instructions\", arXiv 2024",
          "Chen et al., \"StruQ: Defending Against Prompt Injection with Structured Queries\", USENIX Security 2025",
          "Hines et al., \"Defending Against Indirect Prompt Injection Attacks With Spotlighting\", arXiv 2024",
          "Sabelfeld & Myers, \"Language-Based Information-Flow Security\", IEEE Journal on Selected Areas in Communications 2003",
          "OWASP, \"Top 10 for LLM Applications\", 2025"
        ]
      },

      /* -------- P2 -------- */
      {
        id: "P2",
        eyebrow: "Attacking the Stack You Are Defending",
        title: "Adversarial Red-Team Benchmark for SecMAS",
        focus: "Offensive Security · Indirect Injection · Benchmarking",
        problem:
          "SecMAS needs a reproducible benchmark that captures multi-agent " +
          "attack surfaces over the A2A Protocol. Indirect injection " +
          "through retrieved documents, rogue Agent Cards in shared " +
          "orchestrators, malicious Artifacts returned from sub-Tasks, and " +
          "settings drift across long-running A2A sessions all require " +
          "controlled scenarios with measurable outcomes. Building this " +
          "benchmark is what lets every other piece of SecMAS be scored.",
        workOn:
          "You build an attack framework for single agents and " +
          "multi-agent SecMAS deployments running over A2A, reproducing " +
          "current state-of-the-art prompt-injection techniques and " +
          "extending them to the multi-agent setting. The output is a " +
          "formal benchmark suite (controlled scenarios, scoring rubrics, " +
          "baselines) that the rest of SecMAS uses to evaluate its " +
          "defences.",
        directions: [
          "Indirect injection at scale: poisoned documents, tool outputs and shared memory across agents",
          "Privilege escalation paths: chaining low-privilege analytic agents into high-privilege tool calls",
          "Log evasion: techniques that hide injected instructions from system logs and replay",
          "Comparative benchmarking: open- vs. closed-weight models, defended vs. undefended SecMAS configurations",
          "Adversarial pairing with P1: one student attacks, the other defends, with a shared scoring protocol"
        ],
        learn: [
          "Offensive security research method (responsible disclosure, scoped engagements)",
          "Adversarial prompting and indirect injection technique",
          "Benchmark design and statistical evaluation of LLM behaviour",
          "Dual-use ethics of publishing attack tooling"
        ],
        background:
          "Deep Learning (02456) expected. Advanced Machine Learning " +
          "(02460) strongly preferred. Data Security (02239) or IT " +
          "Security (02230) recommended. Strong Python and a willingness " +
          "to read closely about adversarial ML.",
        literature: [
          "Linux Foundation AI & Data, \"Agent2Agent (A2A) Protocol Specification\", 2025 (https://a2a-protocol.org)",
          "Greshake et al., \"Not what you've signed up for\", AISec 2023",
          "Debenedetti et al., \"AgentDojo\", NeurIPS 2024",
          "Zou et al., \"Universal and Transferable Adversarial Attacks on Aligned Language Models\", arXiv 2023",
          "Liu et al., \"Prompt Injection attack against LLM-integrated Applications\", arXiv 2023",
          "Wei, Haghtalab & Steinhardt, \"Jailbroken: How Does LLM Safety Training Fail?\", NeurIPS 2023",
          "Toyer et al., \"Tensor Trust: Interpretable Prompt Injection Attacks from an Online Game\", ICLR 2024",
          "Anil et al., \"Many-shot Jailbreaking\", Anthropic 2024",
          "Yi et al., \"Benchmarking and Defending Against Indirect Prompt Injection Attacks on Large Language Models\", arXiv 2023"
        ]
      },

      /* -------- P3 -------- */
      {
        id: "P3",
        eyebrow: "Network Security, Reimagined for the A2A Protocol",
        title: "Capability-Based Firewall for A2A Traffic",
        focus: "A2A Protocol · Capability Tokens · MVP Build",
        problem:
          "SecMAS's gateway needs the same primitives a network firewall " +
          "provides: open specified communication lines, deny everything " +
          "else, log every flow, terminate sessions that misbehave. The " +
          "agent setting changes the granularity at which those " +
          "primitives operate. Google's Agent2Agent (A2A) Protocol " +
          "defines the message layer (Agent Cards, Tasks, Messages, " +
          "Artifacts over JSON-RPC and SSE) and leaves rich security " +
          "semantics to implementers. The research question is which " +
          "classical firewall designs transfer cleanly to A2A traffic " +
          "and which require new agentic primitives such as " +
          "message-intent classification, capability scoping on Agent " +
          "Cards, and content-aware routing on Task graphs.",
        workOn:
          "You prototype an MVP firewall for A2A traffic that can open " +
          "and close communication lines between Agent Cards, trace " +
          "Tasks with provenance, and enforce rules across a SecMAS " +
          "deployment. The work begins with a careful analysis of which " +
          "classical firewall capabilities (stateful inspection, rate " +
          "limiting, allow/deny rules, segmentation) map to A2A traffic, " +
          "and then designs the agentic primitives that classical " +
          "networking does not provide.",
        directions: [
          "Reference architecture: a typed, capability-based extension to A2A for least-privilege inter-agent calls",
          "Stateful inspection for A2A Tasks: tracking intent across multi-turn delegation",
          "Comparative attack simulation: firewall-protected SecMAS vs. baseline SecMAS under the P2 red-team workload",
          "Performance: throughput, latency and token-cost overhead as a function of policy granularity"
        ],
        learn: [
          "Firewall design at the protocol and policy level",
          "Capability-based security applied to LLM orchestration",
          "System design and protocol engineering for distributed AI",
          "Empirical comparative evaluation under attack"
        ],
        background:
          "Network Security (02233) strongly recommended. Data Security " +
          "(02239) expected. Applied Cryptography (02232) helpful for " +
          "the capability-token design. Deep Learning (02456) useful for " +
          "the message-intent classification track. Solid systems-" +
          "programming background, Python plus comfort with one of Rust, " +
          "Go or C++.",
        literature: [
          "Linux Foundation AI & Data, \"Agent2Agent (A2A) Protocol Specification\", 2025 (https://a2a-protocol.org)",
          "Anthropic, \"Model Context Protocol (MCP) Specification\", 2024",
          "Anderson, \"Security Engineering\" (3rd ed.), Network Security and Access Control chapters",
          "Saltzer & Schroeder, \"The Protection of Information in Computer Systems\", Proceedings of the IEEE, 1975",
          "Miller, Yee & Shapiro, \"Capability Myths Demolished\", Tech. Report SRL2003-02, 2003",
          "Birgisson et al., \"Macaroons: Cookies with Contextual Caveats for Decentralized Authorization in the Cloud\", NDSS 2014",
          "Debenedetti et al., \"AgentDojo\", NeurIPS 2024",
          "Singh, \"Agent Communication Languages: Rethinking the Principles\", IEEE Computer, December 1998",
          "OWASP, \"Top 10 for LLM Applications\": LLM06 (Sensitive Information Disclosure), LLM08 (Excessive Agency)"
        ]
      },

      /* -------- P4 -------- */
      {
        id: "P4",
        eyebrow: "When the Rules Don't Fire",
        title: "Anomaly Detection on SecMAS Gateway Traces",
        focus: "Deep Sequence Models · Log Analytics · Operational Metrics",
        problem:
          "SecMAS's gateway emits a structured trace of every A2A " +
          "interaction (Tasks, Messages, Artifacts, tool calls, " +
          "provenance labels). Slow, multi-step exploits that look " +
          "legitimate at every individual step are the hardest class of " +
          "attack for rule-based defences. Modern sequence models are a " +
          "natural fit for spotting anomalous patterns in that kind of " +
          "trace, and this thesis asks how well they hold up under " +
          "red-team pressure on operational metrics.",
        workOn:
          "You build an end-to-end anomaly detection layer over SecMAS " +
          "A2A traces. Classical baselines (Isolation Forest, one-class " +
          "SVM, PCA) are compared against deep sequence models (DeepLog) " +
          "and Transformer-based detectors (LogBERT, LogLLaMA) on a " +
          "single reproducible protocol, using benign traces collected " +
          "from the SecMAS prototype and attack traces synthesised from " +
          "the P2 red-team suite.",
        directions: [
          "Trace representation: turning messages, tool calls and provenance labels into something a sequence model can ingest",
          "Self-supervised pretraining on benign SecMAS traces, evaluation on held-out attack scenarios",
          "Classical vs. deep models on the same evaluation harness",
          "Interpretability: producing alert explanations a SOC analyst can act on",
          "Operational metrics: detection latency, attacker-controlled false positive rate, behaviour under distribution shift"
        ],
        learn: [
          "Modern deep sequence modelling (RNN, Transformer, masked language modelling)",
          "Log parsing, templating and benchmarking discipline",
          "Reproducible ML evaluation under distribution shift",
          "Designing metrics that survive contact with red teams"
        ],
        background:
          "Deep Learning (02456) expected. Advanced Machine Learning " +
          "(02460) strongly preferred. Machine Learning Operations " +
          "(02476) useful for reproducibility. Computational Tools for " +
          "Data Science (02807) helpful. Comfort with PyTorch.",
        literature: [
          "Du et al., \"DeepLog: Anomaly Detection and Diagnosis from System Logs through Deep Learning\", CCS 2017",
          "Guo, Yuan & Wu, \"LogBERT: Log Anomaly Detection via BERT\", IJCNN 2021",
          "Le & Zhang, \"Log-based Anomaly Detection Without Log Parsing\", ASE 2021",
          "Zhu et al., \"Loghub: A Large Collection of System Log Datasets for AI-driven Log Analytics\", ISSRE 2023",
          "Chandola, Banerjee & Kumar, \"Anomaly Detection: A Survey\", ACM Computing Surveys, 2009",
          "Pang et al., \"Deep Learning for Anomaly Detection: A Review\", ACM Computing Surveys, 2021",
          "Schmidl, Wenig & Papenbrock, \"Anomaly Detection in Time Series: A Comprehensive Evaluation\", VLDB 2022"
        ]
      },

      /* -------- P5 -------- */
      {
        id: "P5",
        eyebrow: "The Lynchpin of the Decision Boundary",
        title: "Scoped Delegation and Time-Bounded Privilege Escalation",
        focus: "Capability Tokens · Formal Semantics · Macaroons",
        problem:
          "SecMAS organises enforcement around a decision boundary. " +
          "Untrusted inputs can inform low-privilege analytic steps. " +
          "Privileged tool actions require an explicit, policy-approved " +
          "and logged transition. The semantics of how privilege flows " +
          "across delegated A2A calls, and how that privilege is bounded " +
          "in time and scope, is the lynchpin of the whole design. A2A " +
          "Agent Cards describe what an agent can do. They do not " +
          "describe under which conditions, for which caller, and for how " +
          "long a given capability is granted. Capability-based security " +
          "and macaroon-style attenuation provide the foundation. A " +
          "clean formalisation for A2A agent graphs remains open.",
        workOn:
          "You formalise the semantics of scoped delegation and " +
          "time-bounded privilege escalation in SecMAS, and prototype a " +
          "token mechanism (macaroon-style attenuated capabilities " +
          "attached to A2A Tasks) in which each delegated call carries " +
          "the smallest capability set required for its sub-task. The " +
          "prototype is integrated with the SecMAS gateway and evaluated " +
          "for verifiable security properties (least privilege, bounded " +
          "blast radius, automatic expiry) against the P2 adversarial " +
          "workload.",
        directions: [
          "Macaroon-style attenuated capabilities for inter-agent calls, including time, scope and provenance caveats",
          "Formal property statements (least privilege, bounded blast radius, replay safety) and a machine-checkable verification path",
          "Empirical study of how escalation granularity affects agent utility on the SecMAS reference workflows",
          "Replay and forensic analysis of escalation events from the gateway audit log"
        ],
        learn: [
          "Formal semantics for access control and capability systems",
          "Capability-based security applied to AI agent orchestration",
          "Policy-as-code design with explicit scope and lifetime",
          "Operational analysis of policy systems under adversarial workload"
        ],
        background:
          "Language-Based Security (02244) recommended. Applied " +
          "Cryptography (02232) helpful for the token mechanism. " +
          "Computational Logic (02181) or Applied Functional Programming " +
          "(02257) for the formal side. Data Security (02239) for the " +
          "access-control foundations. Deep Learning (02456) useful for " +
          "understanding what the policy is constraining.",
        literature: [
          "Linux Foundation AI & Data, \"Agent2Agent (A2A) Protocol Specification\", 2025 (https://a2a-protocol.org)",
          "Birgisson et al., \"Macaroons: Cookies with Contextual Caveats for Decentralized Authorization in the Cloud\", NDSS 2014",
          "Saltzer & Schroeder, \"The Protection of Information in Computer Systems\", Proceedings of the IEEE, 1975",
          "Miller, Yee & Shapiro, \"Capability Myths Demolished\", Tech. Report SRL2003-02, 2003",
          "Levy, \"Capability-Based Computer Systems\", Digital Press, 1984",
          "Sabelfeld & Myers, \"Language-Based Information-Flow Security\", IEEE Journal on Selected Areas in Communications, 2003",
          "Wallace et al., \"The Instruction Hierarchy: Training LLMs to Prioritize Privileged Instructions\", arXiv 2024"
        ]
      }
    ]
  },

  /* ---------- RESEARCH PARTNERS (clickable logo strip) ---------- */
  partners: {
    eyebrow: "RESEARCH PARTNERS",
    title: "Built with DTU Compute, DIREC and ColleaiQ.",
    items: [
      {
        name: "DTU Compute",
        logo: "assets/dtu.png",
        href: "https://www.compute.dtu.dk/"
      },
      {
        name: "DIREC · Digital Research Centre Denmark",
        logo: "assets/direc.png",
        href: "https://direc.dk/"
      },
      {
        name: "ColleaiQ",
        logo: "assets/logo.png",
        href: "https://colleaiq.dk/"
      }
    ]
  },

  /* ---------- TEAM ---------- */
  team: {
    title: "Team",
    groups: [
      {
        org: "DTU Compute · Research Partner",
        members: [
          {
            name: "Nicola Dragoni",
            role: "Professor, DTU Compute (Cyber Security Engineering)",
            note: "DTU project manager and PI",
            link: "https://scholar.google.com/citations?user=M9hLHUkAAAAJ&hl=en"
          }
        ]
      },
      {
        org: "ColleaiQ ApS · Commercial Partner (SME)",
        members: [
          {
            name: "Christoffer Dreist",
            role: "CEO · Industry project manager",
            note: "christofferdreist@colleaiq.dk",
            link: "https://www.linkedin.com/in/christoffer-dreist-b71849186/"
          },
          {
            name: "Mikkel Romvig Grøngård",
            role: "Head of Research · product lead · main company contact",
            note: "mikkelromvig@colleaiq.dk",
            link: "https://www.linkedin.com/in/mikkel-gr%C3%B8ng%C3%A5rd-a8b149286/"
          },
          {
            name: "Martin Christoffersen",
            role: "CTO · Technical implementation lead",
            note: "martinchristoffersen@colleaiq.dk",
            link: "https://www.linkedin.com/in/martin-christoffersen-b48142253/"
          }
        ]
      }
    ]
  },

  /* ---------- GETTING INVOLVED ---------- */
  involve: {
    title: "Interested in joining?",
    steps: [
      { n: "01", title: "Read",    body: "Skim the projects above and pick the one that matches your interests." },
      { n: "02", title: "Contact", body: "Reach out to Nicola (DTU) or Mikkel/Christoffer (ColleaiQ) with a short note about you." },
      { n: "03", title: "Propose", body: "We meet, scope the thesis together, and align on deliverables." }
    ]
  },

  /* ---------- CONTACT / FOOTER ---------- */
  contact: {
    title: "Get in touch.",
    email: "christofferdreist@colleaiq.dk",
    site:  "colleaiq.dk",
    phone: "+45 50 48 14 49"
  },

  footer: {
    line: "© 2026 ColleaiQ ApS  ·  DTU Compute  ·  SecMAS",
    funders: ["DIREC", "Industriens Fond", "National Defence Technology Centre"]
  }

};
