import {
    FiGithub,
    FiTwitter,
    FiLinkedin,
    FiMail,
    FiCode,
    FiLayers,
    FiSmartphone,
    FiDatabase,
    FiCpu
} from 'react-icons/fi'
import { FaReact, FaNodeJs, FaPython } from 'react-icons/fa'
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiGraphql, SiPython, SiCplusplus, SiC } from 'react-icons/si'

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
    { name: 'Email', url: '', icon: FiMail },
]

export const skills = [
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'Next.js', icon: SiNextdotjs },
    { name: 'Python', icon: SiPython },
    { name: 'TailwindCSS', icon: SiTailwindcss },
    { name: 'C++', icon: SiCplusplus },
    { name: 'C', icon: SiC},
]

export const projects = [
    {
        name: 'Foodtuck Website', 
        image: '/images/foodtuck.png',
        description:"Discover mouth-watering meals with ease — browse menus, view chef specialties, and enjoy a seamless food ordering experience." ,
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
        githubUrl: 'https://github.com/Saba988/FinalFigma-9.git',
        liveUrl: 'https://final-figma-9.vercel.app/'
    },
   {
    name: 'Image Gallery Website',
    image: '/images/imagegallary.png',
    description: 'A beautifully designed image gallery to showcase and explore photos using smooth transitions and responsive design.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Saba988/Imagegallary.git',
    liveUrl: 'https://imagegallary-six.vercel.app/'
    },
    {
    name: 'Simple Calculator',
    image: '/images/simplecalculator.png',
    description: 'A clean, responsive calculator built with HTML, CSS, and JavaScript, performing basic math operations with a user-friendly interface..',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Saba988/SimpleCalculator.git',
    liveUrl: 'https://simple-calculator-cctn.vercel.app/'


},
{
    name: 'AI Chatbot with Chainlit',
    image: '/images/chatbot.png',
    description: 'An interactive AI chatbot powered by Chainlit and OpenAI Agent SDK. Supports real-time conversation with custom tools and streaming responses.',
    technologies: ['Chainlit', 'OpenAI Agent SDK', 'Python', 'Railway'],
    githubUrl: 'https://github.com/Saba988/Chainlit_Chatbot.git',
    liveUrl: 'https://web-production-4d6b8.up.railway.app/'
}
,
{
    name: 'Dastarkhwan Planner ',
    image: '/images/dasterkhawn.png',
    description: 'Streamlit platform connecting people to share surplus food, reduce waste, and support communities with dignity.',
    technologies: ['Python', 'Streamlit', 'Pandas', 'Numpy', 'Vercel'],
    githubUrl: 'https://github.com/YourUsername/dastarkhwan-planner',
    liveUrl: 'https://dastarkhwanplanner-sj.streamlit.app/'
}
,
    {
    name: 'Dynamic Blog Platform',
    image: '/images/blog.png',
    description: 'Create and manage dynamic blog content with Next.js. Supports SEO-friendly pages, interactive UI, and real-time content updates.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS','Vercel'],
    githubUrl: 'https://github.com/Alirazahaider/loan-repayment-calculator', 
    liveUrl: 'https://loan-repayment-tracker.vercel.app/' 

    
    }
  
]



export const services = [
    {
        title: 'Web Development',
        description: 'Interactive, scalable web apps using Next.js, TypeScript, Tailwind CSS, and Python backends.',
        icon: FiCode
    },
    {
        title: 'AI & Data Science Solutions',
        description: 'AI-powered apps, data visualizations, and ML models for real-world problems like Fake News Detection and more.',
        icon: FiCpu
    },
    {
        title: 'Streamlit Dashboards & Tools',
        description: 'Build fast, secure, and visually appealing dashboards with Streamlit for business and data applications.',
        icon: FiSmartphone
    },
    {
        title: 'Python Development & Automation',
        description: 'Custom Python solutions including OOP apps, APIs with FastAPI, automation scripts, and secure systems.',
        icon: FiDatabase
    },
    {
        title: 'UI/UX & Personal Branding Tools',
        description: 'Clean, intuitive designs with a focus on user experience, personal branding, and business-centric applications.',
        icon: FiLayers
    }
];

