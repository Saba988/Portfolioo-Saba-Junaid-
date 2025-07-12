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
    I'm a curious and driven Computer Science student with a passion for AI, data science, and web development. I'm currently exploring the world of Python, Streamlit, and Next.js to build meaningful and interactive applications.
</p>
<p className="text-gray-400 mb-6">
    My journey started back in college, and ever since, I've been excited about using technology to solve real-world problems. Whether it's building smart tools, working on creative business ideas, or improving my personal brand, I love turning ideas into action through code and creativity.
</p>

                    
                </motion.div>

                <motion.div
                    variants={fadeIn('left', 'spring', 0.1, 1)}
                    className="md:w-1/2"
                >
                    <h3 className="text-xl font-semibold mb-6">My Skills</h3>
                    <div className="flex flex-wrap gap-4">
                        {skills.map((skill) => (
                            <div
                                key={skill.name}
                                className="px-4 py-2 bg-gray-900 rounded-full flex items-center gap-2"
                            >
                                <skill.icon className="w-5 h-5 text-blue-400" />
                                <span>{skill.name}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.section>
    )
}