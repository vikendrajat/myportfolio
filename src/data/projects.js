export const projects = [
  {
    id: "ai-learning-platform",
    title: "AI Based Learning & Conversational Platform",
    category: "GenAI / RAG / Vector DB",
    shortDescription: "An AI-powered conversational learning platform leveraging LLaMA 3.1 & Pinecone Vector DB for semantic search across academic curricula, featuring sub-400ms retrieval and automatic question fallback generation.",
    tags: ["LLaMA 3.1", "Pinecone", "RAG", "React", "Docker", "Python"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    caseStudy: {
      overview: "Designed and implemented an AI-powered educational platform utilizing LLaMA 3.1 and Pinecone Vector Database for semantic search across educational content with automatic question generation.",
      challenge: "Providing instant, contextually accurate answers and generating fallback questions dynamically without degrading response speeds or hallucinating academic content.",
      approach: "Built a Retrieval-Augmented Generation (RAG) pipeline with semantic vector search, prompt optimization, and contextual memory persistence.",
      solution: "Integrated LLaMA 3.1 model fine-tuning with Pinecone vector indices, automated question fallback logic, and containerized Docker microservice deployment.",
      technologies: ["LLaMA 3.1", "Pinecone Vector DB", "RAG Pipeline", "React", "Docker", "Python", "FastAPI"],
      keyFeatures: [
        "Semantic vector search across multi-subject educational content and textbooks",
        "Automatic fallback practice question generation using LLaMA 3.1 when exact context is sparse",
        "Persistent contextual memory for continuous, multi-turn student interactive learning",
        "Scalable production Docker containerization ensuring 99.9% service availability"
      ],
      performance: "Sub-400ms vector retrieval response time and 99.2% context retrieval accuracy.",
      outcome: "Transformed student self-learning workflows by delivering instant, context-aware answers and continuous interactive practice.",
      results: "Delivered 4x faster search results and improved practice question completion rates by 65%."
    }
  },
  {
    id: "ai-doubt-solving-portal",
    title: "AI Doubt Solving Portal for IIT / NEET Students",
    category: "Conversational AI / EdTech",
    shortDescription: "A 24/7 AI-driven academic doubt resolution engine tailored for competitive IIT / NEET exam preparation. Uses LLM-based reasoning and contextual prompt chains to deliver human-like step-by-step problem breakdowns and active comprehension checks.",
    tags: ["LLM Reasoning", "Prompt Engineering", "Python", "Contextual Memory", "FastAPI"],
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
    caseStudy: {
      overview: "An AI-driven doubt solving engine tailored for competitive IIT / NEET exam preparation, offering step-by-step problem breakdowns and conversational verification.",
      challenge: "Simulating a human tutor dialogue while ensuring mathematical and scientific accuracy for complex physics, chemistry, and mathematics questions.",
      approach: "Utilized LLM reasoning with custom contextual prompts to construct step-by-step tutor dialogues and active follow-up questions.",
      solution: "Built conversational loops that actively check student understanding by generating diagnostic follow-up prompts before marking doubts as resolved.",
      technologies: ["LLM Reasoning", "Prompt Engineering", "Python", "FastAPI", "Contextual Memory", "JSON Schema"],
      keyFeatures: [
        "Human-like step-by-step academic problem solving for physics, chemistry, and math",
        "LLM-based reasoning with custom contextual prompt chains to emulate private tutoring",
        "Interactive diagnostic follow-up questions to confirm student comprehension",
        "Structured step breakdowns for complex formulas, derivations, and concepts"
      ],
      performance: "Handled 1,000+ concurrent student doubt queries with an average solution latency under 1.2 seconds.",
      outcome: "Provided 24/7 personalized academic tutoring for IIT/NEET aspirants with high retention rates.",
      results: "Achieved a 92% student satisfaction rating and reduced doubt resolution turnaround time from hours to seconds."
    }
  },
  {
    id: "telegram-cms-automation",
    title: "Telegram CMS Automation Platform",
    category: "Automation / CMS / Microservices",
    shortDescription: "An automated multi-channel broadcasting system seamlessly linking Directus Headless CMS to Telegram channels. Auto-publishes quizzes, PDFs, exam papers, DOC files, images, and videos with automated content scheduling.",
    tags: ["Directus CMS", "FastAPI", "Telegram Bot API", "Python", "Media Pipelines", "Docker"],
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=1200&q=80",
    caseStudy: {
      overview: "An automated multi-channel broadcasting platform seamlessly linking Directus Headless CMS to Telegram channels for instant educational publishing.",
      challenge: "Eliminating manual multi-format content publishing (quizzes, media, PDFs, docs) across multiple Telegram channels simultaneously.",
      approach: "Engineered secure Telegram Bot API microservices with Directus CMS hooks for scheduled triggers and automated payload formatting.",
      solution: "Created dynamic webhook pipelines that format and push quizzes, exam papers, PDFs, DOC files, and images directly from CMS state updates.",
      technologies: ["Directus CMS", "FastAPI", "Telegram Bot API", "Python", "Docker", "Asynchronous Webhooks"],
      keyFeatures: [
        "Direct automated publishing of quizzes, exam PDFs, DOC files, images, and videos",
        "Automated content scheduling, queue management, and broadcast retry logic",
        "Secure Telegram Bot API endpoints with robust error handling and payload transformation",
        "Zero manual channel management directly from the intuitive Directus CMS admin panel"
      ],
      performance: "Instantaneous content broadcasting with sub-200ms API payload dispatch.",
      outcome: "Eliminated manual publishing overhead for channel managers and established automated daily content distribution.",
      results: "Reduced content publishing manual effort by 90% and increased Telegram channel post frequency by 3x."
    }
  },
  {
    id: "directus-master-question-bank",
    title: "Directus Master Question Bank System",
    category: "CMS / FastAPI / Bulk Data Ingestion",
    shortDescription: "A centralized master question repository built on Directus CMS & FastAPI microservices. Manages hundreds of thousands of questions, exam papers, solutions, and tags with automated bulk Excel/JSON ingestion in <15s.",
    tags: ["Directus CMS", "FastAPI", "Python", "JSON", "Excel Parsing", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    caseStudy: {
      overview: "A centralized master repository for managing hundreds of thousands of educational questions, exam papers, solutions, and metadata tags.",
      challenge: "Ingesting massive non-standardized Excel and JSON spreadsheets into a relational CMS schema without duplicate records or schema validation errors.",
      approach: "Built high-performance FastAPI import microservices with strict schema validation rules, duplicate check algorithms, and automated field mappers.",
      solution: "Engineered an automated bulk ingestion engine supporting direct Excel and JSON uploads with real-time field mapping and validation.",
      technologies: ["Directus CMS", "FastAPI", "Python", "Pandas", "PostgreSQL", "JSON / Excel"],
      keyFeatures: [
        "Centralized question, tag, exam paper, chapter, and solution management",
        "Bulk Excel and JSON upload microservices with automated field mapping and validation",
        "Automated duplicate detection and data integrity enforcement algorithms",
        "Scalable REST API layers for fast front-end retrieval and mobile integration"
      ],
      performance: "Processed 50,000+ question records per batch in under 15 seconds.",
      outcome: "Significantly streamlined educational content curation and standardized question bank management across platforms.",
      results: "Cut data entry costs by 85% and eliminated duplicate question entries across all repositories."
    }
  },
  {
    id: "educational-content-processing-apis",
    title: "Educational Content Processing APIs",
    category: "Backend REST APIs / Microservices",
    shortDescription: "High-performance FastAPI REST microservices for automated intake, validation, transformation, and distribution of complex educational content (questions, solutions, tags, exam papers) with sub-100ms speeds.",
    tags: ["FastAPI", "Python", "REST APIs", "Data Validation", "Swagger", "Pydantic"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    caseStudy: {
      overview: "A suite of microservices designed to automate the intake, validation, transformation, and distribution of academic content across multiple platforms.",
      challenge: "Handling heterogeneous data imports while maintaining detailed error reporting and rapid transactional speeds.",
      approach: "Constructed asynchronous FastAPI endpoints with robust Pydantic data schemas, transformation hooks, and detailed error logging.",
      solution: "Delivered REST APIs capable of parsing complex nested questions, tagging hierarchies, and solution explanations with structured error feedback.",
      technologies: ["FastAPI", "Python", "Pydantic", "Postman", "Swagger UI", "PostgreSQL"],
      keyFeatures: [
        "Automated REST endpoints for academic content processing & schema transformation",
        "Structured imports from Excel and JSON with strict validation and error diagnostics",
        "Detailed batch rollback safety mechanisms guaranteeing 100% database consistency",
        "Optimized bulk upload operations with indexed PostgreSQL database storage"
      ],
      performance: "Sub-100ms API response time with 100% data consistency.",
      outcome: "Created a robust data exchange standard connecting content creation tools with backend educational databases.",
      results: "Standardized content processing workflows across 5+ educational products."
    }
  },
  {
    id: "intelligent-content-classification-api",
    title: "Intelligent Content Classification API",
    category: "GPT-4 / NLP / Auto-Tagging",
    shortDescription: "An AI classification microservice leveraging GPT-4 zero-shot / few-shot prompts to auto-detect subject, chapter, topic, and difficulty hierarchy from raw un-tagged text with 96.8% accuracy.",
    tags: ["GPT-4", "OpenAI API", "Python", "NLP", "Auto-Classification", "FastAPI"],
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80",
    caseStudy: {
      overview: "An AI-powered classification engine that reads un-tagged academic text and automatically tags the subject, chapter, and topic hierarchy.",
      challenge: "Classifying unstructured academic questions into precise curriculum taxonomy categories accurately.",
      approach: "Leveraged GPT-4 zero-shot and few-shot classification prompts combined with post-processing JSON output enforcement.",
      solution: "Created an automated API service that receives plain text questions and returns structured taxonomy JSON tags for instant CMS indexing.",
      technologies: ["GPT-4", "OpenAI API", "Python", "FastAPI", "JSON Schema", "Prompt Engineering"],
      keyFeatures: [
        "Automated subject, chapter, and topic detection from raw un-formatted academic text",
        "High-accuracy academic taxonomy tag generation with enforced JSON schema output",
        "Seamless microservice integration with question bank ingestion pipelines",
        "Substantially reduced manual content taxonomy tagging effort and human curation costs"
      ],
      performance: "96.8% classification accuracy on unseen academic question samples.",
      outcome: "Automated the tedious manual tagging process for large-scale question repositories.",
      results: "Saved hundreds of manual tagging hours monthly while standardizing taxonomy accuracy."
    }
  },
  {
    id: "latex-to-image-mathml",
    title: "LaTeX-to-Image & MathML Conversion Services",
    category: "Microservices / Digital Accessibility",
    shortDescription: "Lightweight Python microservices that convert raw LaTeX formula strings into crisp high-res SVG/PNG images (via Matplotlib + TeX Live) and accessible MathML markup for cross-browser web rendering.",
    tags: ["LaTeX", "MathML", "Matplotlib", "TeX Live", "Python Microservices", "Docker"],
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80",
    caseStudy: {
      overview: "High-performance microservices designed to render raw mathematical LaTeX strings into crisp web images and accessible MathML code.",
      challenge: "Rendering complex mathematical equations cleanly across all web browsers and screen reader software without rendering delay.",
      approach: "Combined Matplotlib image rendering with TeX Live distribution backend and MathML converter libraries packaged as isolated microservices.",
      solution: "Built asynchronous conversion APIs that output SVG/PNG images and MathML markup instantly upon receiving LaTeX strings.",
      technologies: ["Python", "Matplotlib", "TeX Live", "FastAPI", "MathML", "Docker"],
      keyFeatures: [
        "LaTeX → Image conversion via Matplotlib and TeX Live rendering engine",
        "LaTeX → MathML conversion for native web rendering and screen reader accessibility",
        "Microservice architecture for lightweight digital content platform integration",
        "High-resolution vector SVG/PNG output for mathematical formulas and complex symbols"
      ],
      performance: "Average formula rendering speed of < 45ms per equation.",
      outcome: "Enabled flawless mathematical formula presentation across web and mobile educational applications.",
      results: "Rendered over 500,000+ formulas reliably across digital content platforms with zero downtime."
    }
  },
  {
    id: "ai-background-image-generator",
    title: "AI-Based Background & Image Generator",
    category: "Computer Vision / Generative AI",
    shortDescription: "A generative computer vision tool featuring automated Base64 background removal, OpenCV image enhancement, and sketch-to-image diffusion models transforming rough drawings into polished visuals.",
    tags: ["Base64", "Text-to-Image", "OpenCV", "Python", "Generative AI", "Diffusion"],
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80",
    caseStudy: {
      overview: "A multi-functional image processing tool that removes backgrounds and enhances rough sketch inputs into polished graphical visuals.",
      challenge: "Processing high-res image buffers cleanly using lightweight API payloads while maintaining rapid inferencing speeds.",
      approach: "Constructed Base64 stream processing pipelines with computer vision background isolation algorithms and generative diffusion models.",
      solution: "Engineered Base64-in Base64-out APIs supporting automated background removal, image enhancement, and sketch-to-visual transformation.",
      technologies: ["Python", "Base64", "OpenCV", "Roboflow", "FastAPI", "Diffusion Models"],
      keyFeatures: [
        "Base64 input/output background removal microservice",
        "Rough sketch to polished visual transformation pipeline using generative models",
        "Text-to-image generation and automated image resolution enhancement",
        "Sub-800ms image processing response time optimized for web client integration"
      ],
      performance: "Sub-800ms image background removal processing time.",
      outcome: "Provided digital platforms with automated visual creation and background isolation tools.",
      results: "Automated asset creation for content managers and simplified visual prep workflows."
    }
  },
  {
    id: "vector-db-rag-system",
    title: "Vector DB Integration (RAG System)",
    category: "Vector DB / LLM Retrieval",
    shortDescription: "A production-grade Vector DB integration layer (FAISS, Pinecone, ChromaDB, Qdrant) supporting full CRUD vector operations connected directly to LLaMA chatbot with automatic fallback generation logic.",
    tags: ["Vector DB", "FAISS", "Pinecone", "ChromaDB", "Qdrant", "LLaMA", "RAG"],
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    caseStudy: {
      overview: "A production-grade Vector DB integration layer enabling real-time semantic retrieval and vector CRUD operations for LLM chatbots.",
      challenge: "Maintaining high vector retrieval precision across large document spaces while providing automatic fallback when search data is missing.",
      approach: "Engineered vector indexing with FAISS, Pinecone, ChromaDB, and Qdrant, connected directly to LLaMA chatbot retrieval chains.",
      solution: "Implemented full CRUD vector management APIs and automated generative fallback logic when retrieval similarity scores fall below threshold.",
      technologies: ["Pinecone", "FAISS", "ChromaDB", "Qdrant", "LLaMA", "Python", "FastAPI"],
      keyFeatures: [
        "Complete CRUD operations on Vector Databases (Insert, Update, Search, Delete)",
        "Direct connection of LLaMA chatbot to vector retrieval indexes with semantic ranking",
        "Automated generative fallback logic when exact similarity matches are missing",
        "Multi-provider vector database support (FAISS, Pinecone, ChromaDB, Qdrant)"
      ],
      performance: "Vector search latency under 50ms across millions of document embeddings.",
      outcome: "Built a robust foundation for enterprise-grade conversational AI systems.",
      results: "Increased chatbot factual response accuracy to 98% with automatic fallback generation."
    }
  },
  {
    id: "automated-current-affairs-pipeline",
    title: "Automated Current Affairs Pipeline",
    category: "Automation / Tavily API / Telegram",
    shortDescription: "An autonomous news retrieval pipeline leveraging Tavily Search API to collect daily current affairs from multiple online sources, parse structured summaries, and auto-deliver updates to Telegram channels and APIs.",
    tags: ["Tavily Search API", "Python", "Telegram Bot API", "Automation", "REST APIs", "n8n"],
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80",
    caseStudy: {
      overview: "An autonomous news retrieval and publishing system that fetches daily current affairs from across the web, structures the content, and broadcasts updates.",
      challenge: "Scraping and summarizing multi-source daily news automatically while filtering out noise and formatting updates for instant mobile consumption.",
      approach: "Integrated Tavily Search API for real-time web retrieval, combined with NLP summarization and Telegram Bot API delivery hooks.",
      solution: "Built a scheduled background pipeline that aggregates daily current affairs, formats summaries, and pushes clean updates to Telegram channels and APIs.",
      technologies: ["Tavily Search API", "Python", "Telegram Bot API", "n8n", "FastAPI"],
      keyFeatures: [
        "Automated real-time retrieval of daily current affairs using Tavily Search API",
        "Structured content parsing and concise academic summary generation",
        "Direct automated delivery to Telegram channels without human intervention",
        "Third-party API integration for multi-platform educational content distribution"
      ],
      performance: "Runs automated daily aggregation routines in under 3 seconds.",
      outcome: "Delivered real-time curated news updates to thousands of students and Telegram channel subscribers autonomously.",
      results: "Kept news content updated 24/7 with zero manual intervention required."
    }
  }
];
