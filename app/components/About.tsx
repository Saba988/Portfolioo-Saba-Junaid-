'use client'

import { motion } from 'framer-motion'
import { fadeIn, textVariant } from '@/app/lib/animations'
import { skills } from '@/app/lib/constants'

export default function About() {
    return (
        <motion.section
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="pb-20 pt-5"
            id="about"
        >
            <motion.div variants={textVariant()}>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
                <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-500 mb-8"></div>
            </motion.div>

            <div className="flex flex-col md:flex-row gap-12">
                <motion.div
                    variants={fadeIn('right', 'spring', 0.1, 1)}
                    className="md:w-1/2"
                >
                    <p className="text-gray-400 mb-6">
                        I'm a Computer Science student focused on Agentic AI, data science, and software development. I enjoy turning ideas into useful applications, from AI-powered assistants and automation workflows to data-driven tools.
                    </p>
                    <p className="text-gray-400 mb-6">
                        My recent work includes building Model Context Protocol (MCP) servers with tools, resources, and prompts, integrating AI agents, and developing Python applications with Streamlit and Chainlit. I value learning by building, testing, and improving real projects.
                    </p>
                    <div className="mb-7">
                        <h3 className="text-xl font-semibold mb-3">Career Direction: Forward Deployed Engineering</h3>
                        <p className="text-gray-400">
                            Aspiring Forward Deployed Engineer (FDE), interested in working closely with users and teams to understand real problems, build practical AI-powered solutions, integrate them with existing systems, and improve them through testing and feedback.
                        </p>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Learning & Development</h3>
                    <p className="text-gray-400 mb-3">BS Computer Science — Virtual University</p>
                    <p className="text-gray-400 mb-3">AI & Data Science training — Saylani Mass IT Training and PITP (NED)</p>
                    <p className="text-gray-400 mb-3">Panaversity Learn MCP Bootcamp · GIAIC AI & Computing · Bano Qabil 4.0</p>

>
                </motion.div>

                <motion.div
                    variants={fadeIn('left', 'spring', 0.1, 1)}
                    className="md:w-1/2"
                >
                    <h3 className="text-xl font-semibold mb-6">My Skills</h3>
                    <div className="flex flex-wrap gap-4">
                        {skills.map((skill) => (
                            <div key={skill.name} className="px-4 py-2 bg-gray-900 rounded-full flex items-center gap-2">
                                <skill.icon className="w-5 h-5 text-blue-400" />
                                <span>{skill.name}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

            <motion.div variants={fadeIn('up', 'spring', 0.1, 1)} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                    <div className="contents">
                            <div className="h-full rounded-xl border border-gray-800 bg-gray-900/70 p-5">
                                <h3 className="text-lg font-semibold mb-2">AI Agent and AI Automation</h3>
                                <p className="text-sm text-purple-300 mb-3">Speaker / Session Lead · Saylani Mass IT Training (SMIT)</p>
                                <p className="text-gray-400 text-sm mb-3">
                                    Led a practical, learn-by-doing session on building AI agents and automating real-world tasks.
                                </p>
                                <ul className="list-disc list-inside space-y-2 text-sm text-gray-400">
                                    <li>Building a simple AI agent to perform tasks</li>
                                    <li>Creating automated workflows to reduce manual effort</li>
                                    <li>Exploring real-world applications of AI</li>
                                    <li>Integrating AI automation into personal projects</li>
                                </ul>
                            </div>
                            <div className="h-full rounded-xl border border-gray-800 bg-gray-900/70 p-5">
                                <h3 className="text-lg font-semibold mb-2">AI-Assisted Coding with OpenCode</h3>
                                <p className="text-sm text-purple-300 mb-3">Saylani Mass IT Training (SMIT)</p>
                                <p className="text-gray-400 text-sm mb-3">
                                    A hands-on workshop exploring how OpenCode can support practical software development.
                                </p>
                                <ul className="list-disc list-inside space-y-2 text-sm text-gray-400">
                                    <li>OpenCode setup, authentication, and editor/terminal workflow</li>
                                    <li>Planning tasks with Plan Mode before implementation with Build Mode</li>
                                    <li>Writing effective prompts and guiding AI-assisted coding</li>
                                    <li>Developing a practical Streamlit project, followed by testing and troubleshooting</li>
                                </ul>
                            </div>
                    </div
            </motion.div>
            </div>
        </motion.section>
    )
}
