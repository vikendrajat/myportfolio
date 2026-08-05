/**
 * Studio Content Data
 * 
 * Custom content for Shan's interactive monitor towers.
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#00D9FF',
        accentColor: '#5BE7FF',
        icon: '▶',
        label: 'Tech Demo',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#5BE7FF',
        accentColor: '#00D9FF',
        icon: '📝',
        label: 'Case Study',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#00D9FF',
        accentColor: '#5BE7FF',
        icon: '📱',
        label: 'Micro Motion',
        shape: 'phone', // Vertical phone
    },
    linkedin: {
        color: '#00D9FF',
        accentColor: '#5BE7FF',
        icon: 'in',
        label: 'Milestone',
        shape: 'monitor',
    },
    codrops: {
        color: '#00D9FF',
        accentColor: '#5BE7FF',
        icon: '💧',
        label: 'Featured',
        shape: 'monitor',
    },
};

const RAW_CONTENT_DATA = [
    // ============ Case Studies / Projects ============
    {
        id: 'studio-ai-learning-platform',
        platform: 'blog',
        title: 'AI Based Learning Platform: LLaMA 3.1 & Pinecone RAG System',
        description: 'Designed an AI-powered learning platform using LLaMA 3.1, RAG, and Pinecone Vector Database with semantic search and fallback question generation.',
        frontTexture: '/textures/studio/monitorfront_postnafbdoublewinner.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_postnafbdoublewinner_painted.webp',
        thumbnail: null,
        url: '#project/ai-learning-platform',
        date: '2025-03-24',
        readTime: '8 min',
    },
    {
        id: 'studio-ai-doubt-solving-portal',
        platform: 'blog',
        title: 'AI Doubt Solving Portal: Step-by-Step Conversational AI Tutor',
        description: 'Developing an AI-powered doubt solving platform for IIT / NEET students with LLM-based reasoning, contextual prompts, and interactive follow-up questions.',
        frontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp',
        thumbnail: null,
        url: '#project/ai-doubt-solving-portal',
        date: '2025-02-15',
        readTime: '7 min',
    },
    {
        id: 'studio-telegram-cms-automation',
        platform: 'blog',
        title: 'Telegram CMS Automation: Directus + FastAPI Microservices',
        description: 'Built a Telegram automation platform fully integrated with Directus CMS for auto-publishing quizzes, PDFs, DOC files, images, and scheduled media.',
        frontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp',
        thumbnail: null,
        url: '#project/telegram-cms-automation',
        date: '2025-01-10',
        readTime: '9 min',
    },
    {
        id: 'studio-directus-question-bank',
        platform: 'linkedin',
        title: 'Directus Master Question Bank: Bulk JSON/Excel Ingestion',
        description: 'Engineered a centralized Master Question Bank Management System using Directus CMS with FastAPI import microservices and duplicate validation.',
        thumbnail: null,
        url: '#project/directus-master-question-bank',
        date: '2025-12-18',
        readTime: '6 min',
    },
    {
        id: 'studio-content-classification',
        platform: 'blog',
        title: 'GPT-4 Intelligent Content Classification API',
        description: 'Developed an automated API using GPT-4 that auto-detects subject, chapter, and topic of text inputs for question bank auto-tagging.',
        thumbnail: null,
        url: '#project/intelligent-content-classification-api',
        date: '2025-11-28',
        readTime: '7 min',
    },
    {
        id: 'studio-vector-db-rag',
        platform: 'tiktok',
        title: 'Vector DB Integration: FAISS, Pinecone, ChromaDB & Qdrant',
        description: 'CRUD operations on Vector Databases connected to LLaMA chatbot with fallback generation logic when data is unavailable.',
        frontTexture: '/textures/studio/phonefront_followmeontiktok.webp',
        paintedFrontTexture: '/textures/studio/phonefront_followmeontiktok_painted.webp',
        thumbnail: null,
        url: '#project/vector-db-rag-system',
        date: '2025-03-01',
        views: '5.2K',
        likes: '840',
    },
    {
        id: 'studio-current-affairs-pipeline',
        platform: 'blog',
        title: 'Automated Current Affairs Pipeline via Tavily Search API',
        description: 'Automated daily current affairs retrieval pipeline fetching multi-source web news into structured updates delivered directly to Telegram.',
        thumbnail: null,
        url: '#project/automated-current-affairs-pipeline',
        date: '2025-10-15',
        readTime: '10 min',
    },
];

const ytTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego.webp', '/textures/studio/tvfront_filmikedytowaniezdjec.webp'];
const ytPaintedTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp', '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp'];
const blogTextures = ['/textures/studio/monitorfront_postnafbdoublewinner.webp'];
const blogPaintedTextures = ['/textures/studio/monitorfront_postnafbdoublewinner_painted.webp'];
const ttTextures = ['/textures/studio/phonefront_followmeontiktok.webp'];
const ttPaintedTextures = ['/textures/studio/phonefront_followmeontiktok_painted.webp'];

let ytIdx = 0, blogIdx = 0, ttIdx = 0;
let ytPIdx = 0, blogPIdx = 0, ttPIdx = 0;

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => {
    return {
        ...item,
        frontTexture: item.frontTexture || (
            item.platform === 'youtube' ? ytTextures[ytIdx++ % ytTextures.length] :
                item.platform === 'blog' ? blogTextures[blogIdx++ % blogTextures.length] :
                    ttTextures[ttIdx++ % ttTextures.length]
        ),
        paintedFrontTexture: item.paintedFrontTexture || (
            item.platform === 'youtube' ? ytPaintedTextures[ytPIdx++ % ytPaintedTextures.length] :
                item.platform === 'blog' ? blogPaintedTextures[blogPIdx++ % blogPaintedTextures.length] :
                    ttPaintedTextures[ttPIdx++ % ttPaintedTextures.length]
        )
    };
});

export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
