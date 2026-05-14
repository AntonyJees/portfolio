import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useMousePosition } from '../hooks/useMousePosition';
import { Code2, Terminal, Cpu } from 'lucide-react';

const skills = [
    {
        category: "Languages",
        icon: <Code2 size={20} />,
        items: ["Java", "Python", "JavaScript", "C", "C++", "PHP"]
    },
    {
        category: "Backend",
        icon: <Terminal size={20} />,
        items: ["Spring Boot", "REST APIs", "MySQL", "PostgreSQL", "MS SQL", "Redis"]
    },
    {
        category: "DevOps & Cloud",
        icon: <Cpu size={20} />,
        items: ["AWS", "Docker", "Kubernetes", "Jenkins", "GitHub Workflows"]
    }
];

const SkillCard = ({ skillGroup, index }) => {
    const cardRef = useRef(null);
    useMousePosition(cardRef);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
        >
            <div 
                ref={cardRef}
                className="mac-glass glow-card rounded-2xl p-8 transition-all group"
            >
                <div className="flex items-center gap-2 mb-8 relative z-10">
                    <div className="w-3 h-3 rounded-full mac-button-red"></div>
                    <div className="w-3 h-3 rounded-full mac-button-yellow"></div>
                    <div className="w-3 h-3 rounded-full mac-button-green"></div>
                    <span className="text-gray-400 dark:text-white/10 text-[9px] ml-4 tracking-widest uppercase font-bold">{skillGroup.category}.SKILL</span>
                </div>

                <h3 className="text-sm font-bold mb-8 text-mac-blue uppercase tracking-widest flex items-center gap-3 relative z-10">
                    {skillGroup.icon}
                    {skillGroup.category}
                </h3>
                
                <div className="flex flex-wrap gap-2 relative z-10">
                    {skillGroup.items.map((item, i) => (
                        <span
                            key={i}
                            className="px-4 py-2 bg-black/5 dark:bg-white/5 text-gray-500 dark:text-white/40 text-xs rounded-xl border border-black/5 dark:border-white/5 hover:bg-black/10 dark:hover:bg-white/10 hover:text-gray-800 dark:hover:text-white hover:border-black/20 dark:hover:border-white/20 transition-all cursor-default"
                        >
                            {item}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const Skills = () => {
    return (
        <section id="skills" className="py-24 bg-transparent text-gray-800 dark:text-white font-mono transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center"
                >
                    <div className="text-gray-400 dark:text-white/20 text-xs mb-4 tracking-widest uppercase">
                        04 // Skills
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        Technical <span className="text-gray-400 dark:text-white/40">Stack</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skillGroup, index) => (
                        <SkillCard key={index} skillGroup={skillGroup} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;


