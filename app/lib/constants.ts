import {
    FiGithub,
    FiLinkedin,
    FiMail,
    FiCode,
    FiLayers,
    FiSmartphone,
    FiDatabase,
    FiCpu
} from 'react-icons/fi'
import {
    SiNextdotjs,
    SiTypescript,
    SiTailwindcss,
    SiPython,
    SiCplusplus,
    SiC
} from 'react-icons/si'

export const navLinks = [
    { name: 'Home', href: 'home' },
    { name: 'About', href: 'about' },
    { name: 'Projects', href: 'projects' },
    { name: 'Services', href: 'services' },
    { name: 'Contact', href: 'contact' },
];

export const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/Saba988', icon: FiGithub },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/saba-junaid-ab86b1313/', icon: FiLinkedin },
    { name: 'Email', url: 'mailto:sabajunaid146@gmail.com', icon: FiMail },
]

export const skills = [
    { name: 'Python', icon: SiPython },
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'JavaScript', icon: SiTypescript },
    { name: 'C++', icon: SiCplusplus },
    { name: 'C', icon: SiC },
    { name: 'Next.js', icon: SiNextdotjs },
    { name: 'React.js', icon: SiNextdotjs },
    { name: 'Tailwind CSS', icon: SiTailwindcss },
    { name: 'MCP Tools, Resources & Prompts', icon: FiCpu },
    { name: 'AI Agents & LLM Integrations', icon: FiCpu },
    { name: 'RAG', icon: FiDatabase },
    { name: 'n8n Automation', icon: FiLayers },
    { name: 'Pandas & NumPy', icon: FiDatabase },
    { name: 'Scikit-learn', icon: FiDatabase },
    { name: 'Streamlit', icon: FiSmartphone },
    { name: 'Chainlit', icon: FiCode },
    { name: 'Cloudflare Workers & KV', icon: FiCpu },
    { name: 'OpenCode', icon: FiCode },
    { name: 'OpenClaw', icon: FiCpu },
    { name: 'Git & GitHub', icon: FiGithub },
]

export const projects = [
    {
        name: 'Foodtuck Website',
        image: '/images/foodtuck.png',
        description: 'Discover mouth-watering meals with ease — browse menus, view chef specialties, and enjoy a seamless food ordering experience.',
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
        githubUrl: 'https://github.com/Saba988/FinalFigma-9.git',
        liveUrl: 'https://final-figma-9.vercel.app/'
    },
    {
        name: 'MCP Server Development',
        image: '/images/mcp-server.svg',
        description: 'Building and deploying Model Context Protocol servers with custom tools, URI-based resources, reusable prompts, and resource change notifications. Integrated and tested with Claude and ChatGPT using TypeScript, Cloudflare Workers, and Cloudflare KV.',
        technologies: ['TypeScript', 'MCP SDK', 'Cloudflare Workers', 'Cloudflare KV', 'Claude', 'ChatGPT'],
        githubUrl: 'https://github.com/Saba988/learn-mcp',
        liveUrl: ''
    },
    {
        name: 'AI-Native Textbook',
        image: '/images/mcp-server.svg',
        description: 'A structured, version-controlled textbook website built with Docusaurus, organizing learning content into clear documentation and chapters.',
        technologies: ['Docusaurus', 'React', 'Markdown', 'Documentation'],
        githubUrl: 'https://github.com/Saba988/book-creation-hackathonnn',
        liveUrl: ''
    },
    {
        name: 'AI Chatbot with Chainlit',
        image: '/images/chatbot.png',
        description: 'An interactive AI chatbot built with Chainlit and OpenAI Agent SDK, demonstrating conversational AI and agent orchestration.',
        technologies: ['Chainlit', 'OpenAI Agent SDK', 'Python', 'Railway'],
        githubUrl: 'https://github.com/Saba988/Chainlit_Chatbot.git',
        liveUrl: 'https://web-production-4d6b8.up.railway.app/'
    },
    {
        name: 'n8n AI Call Agent',
        image: '/images/n8n-ai-call-agent.svg',
        description: 'An automated voice appointment booking agent integrating ElevenLabs voice AI, n8n webhook workflows, and Google Sheets for appointment data. Illustrative project visual; live demo is currently unavailable.',
        technologies: ['n8n', 'ElevenLabs', 'Google Sheets', 'Webhooks', 'Voice AI'],
        githubUrl: '',
        liveUrl: ''
    },
    {
        name: 'Dastarkhwan Planner',
        image: '/images/dasterkhawn.png',
        description: 'A Streamlit food donation planning app designed to help organize surplus food sharing and community support.',
        technologies: ['Python', 'Streamlit', 'Pandas', 'NumPy'],
        githubUrl: '',
        liveUrl: 'https://dastarkhwanplanner-sj.streamlit.app/'
    }
]

export const services = [
    {
        title: 'AI & Agentic Development',
        description: 'AI-powered applications, agent workflows, and Model Context Protocol integrations using practical, modern tools.',
        icon: FiCpu
    },
    {
        title: 'Data Science & Python',
        description: 'Python-based data analysis, data-driven applications, and interactive tools using the data science ecosystem.',
        icon: FiDatabase
    },
    {
        title: 'Web Development',
        description: 'Responsive web interfaces and applications using React, Next.js, TypeScript, and Tailwind CSS.',
        icon: FiCode
    },
    {
        title: 'Workflow Automation',
        description: 'Connected workflows and practical automations using tools such as n8n and AI integrations.',
        icon: FiLayers
    },
    {
        title: 'Streamlit & Chatbot Apps',
        description: 'Interactive dashboards, Python applications, and conversational interfaces using Streamlit and Chainlit.',
        icon: FiSmartphone
    }
];