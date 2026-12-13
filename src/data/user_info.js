const info = {
  main: {
    name: "Bitra Pavan Kumar",
    role: "AI Developer · Agentic AI & Generative AI",
    badge: "AI Developer · Cognizant · Hyderabad",
    description:
      "AI Developer specializing in Agentic AI and Generative AI. I architect multi-agent workflows, enterprise Retrieval-Augmented Generation (RAG) pipelines, and automated LLM evaluation frameworks that turn enterprise and web data into reliable, source-linked insights.",
    email: "bitrasrinivaspavan@gmail.com",
    phone: "+91 8555866173",
    location: "Hyderabad, India",
  },
  resume: {
    link: "/Bitra_Pavan_Kumar_Resume.pdf",
  },
  socials: {
    github: "https://github.com/srinivaspavan73",
    linkedin: "https://linkedin.com/in/bitrapavankumar",
    email: "mailto:bitrasrinivaspavan@gmail.com",
  },
  experience: [
    {
      position: "AI Developer",
      company: "Cognizant (Designation: Programmer Analyst)",
      duration: "Jan 2026 – Present",
      location: "Hyderabad, India",
descriptions: [
        "Engineered 4 LLM-powered agent workflows for enterprise sales teams that retrieve CRM records, book appointments and prepare pre-visit customer briefings through natural-language chat.",
        "Designed multi-agent orchestration with intent routing, tool calling and agent-to-agent delegation in Microsoft Copilot Studio, completing multi-step tasks in a single conversation.",
        "Built Retrieval-Augmented Generation (RAG) pipelines combining enterprise master data with live web search to deliver customer research in a single view.",
        "Optimized LLM prompts for summarization, relevance ranking and de-duplication, delivering concise, relevant and source-linked outputs.",
        "Established an LLM evaluation process with 20+ multi-turn test conversations and custom scoring rubrics to detect hallucinations and retrieval failures.",
        "Automated end-to-end UI testing of interactive agent workflows with computer-use agents, covering card and button interactions that text-only evaluations could not test.",
        "Integrated agents with Dataverse CRM, Microsoft Entra ID, Teams and Power Automate through APIs and connectors for secure, real-time access to business data.",
      ],
    },
  ],
  projects: [
    {
      title: "Self-Correcting Research Agent",
      badge: "Multi-Agent RAG",
      description:
        "Multi-agent research system that decomposes complex queries, retrieves relevant sources via semantic search in ChromaDB, and drafts cited answers. Includes a dedicated claim-verification agent that checks outputs against retrieved chunks and triggers bounded retries when unsupported statements are detected.",
      technologies: ["Python", "LangGraph", "LangChain", "ChromaDB", "Embeddings", "Flask"],
      github: "https://github.com/srinivaspavan73",
    },
    {
      title: "LLM Evaluation & Red-Teaming Toolkit",
      badge: "LLMOps & Guardrails",
      description:
        "Automated evaluation and red-teaming harness testing conversational agents across 200+ scenarios for hallucinations, prompt injection resilience, and retrieval precision against custom scoring rubrics. Includes a Streamlit dashboard comparing prompts and models on accuracy, latency, and token cost.",
      technologies: ["Python", "LangChain", "Streamlit", "Pandas", "LLM APIs", "Git"],
      github: "https://github.com/srinivaspavan73",
    },
  ],
  skills: {
    "Generative AI": [
      "LLMs",
      "Prompt Engineering",
      "RAG",
      "Embeddings",
      "Vector Databases",
      "LLM Evaluation",
    ],
    "Agentic AI": [
      "AI Agents",
      "Multi-Agent Systems",
      "LLM Orchestration",
      "Tool Calling",
      "LangChain",
      "LangGraph",
    ],
    "AI / ML & Data": [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "TensorFlow",
      "Scikit-learn",
      "SQL",
      "Pandas",
      "NumPy",
    ],
    "Platforms & Tools": [
      "Microsoft Copilot Studio",
      "Power Automate",
      "Dataverse",
      "Flask",
      "Streamlit",
      "MySQL",
      "Git",
      "GitHub",
    ],
  },
  education: [
    {
      school: "KKR and KSR Institute of Technology and Sciences",
      degree: "Bachelor of Technology in Computer Science and Data Science",
      year: "2021 – 2025 · CGPA: 8.00",
    },
  ],
  contact: {
    title: "Let’s Build Intelligent Systems",
    description:
      "Open to discussions around Agentic AI architectures, enterprise RAG pipelines, LLM evaluation, and AI engineering roles. Reach out directly via email, phone, or social links.",
  },
  footer: "© 2026 Bitra Pavan Kumar",
};

export default info;
