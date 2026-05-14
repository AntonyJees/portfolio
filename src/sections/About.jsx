import React from "react";
import { motion } from "framer-motion";

const About = () => {
    return (
        <section id="about" className="py-24 bg-transparent text-gray-800 dark:text-white font-mono transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
                >
                    <div>
                        <div className="text-gray-400 dark:text-white/20 text-xs mb-4 tracking-widest uppercase">
                            01 // About Me
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
                            Crafting Digital <span className="text-gray-400 dark:text-white/40">Excellence</span>
                        </h2>

                        <div className="space-y-6 text-gray-600 dark:text-white/60 text-lg leading-relaxed">
                            <p>
                                I am a passionate <span className="text-gray-800 dark:text-white font-semibold underline decoration-black/20 dark:decoration-white/20 underline-offset-4">Software Engineer</span> and <span className="text-gray-800 dark:text-white font-semibold underline decoration-black/20 dark:decoration-white/20 underline-offset-4">AI Master's Student</span> based in Berlin.
                                With over 3 years of professional experience, I specialize in building scalable backend systems and intelligent solutions.
                            </p>

                            <p>
                                My journey began with a BSc in Computer Science, and I have since contributed to major projects in Logistics, Low Code Platforms, and Hospitality sectors.
                                I am deeply interested in distributed systems, cloud computing, and the intersection of AI with traditional software engineering.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 mt-12">
                            {["Backend", "AI / ML", "Cloud", "System Architecture"].map((item) => (
                                <span key={item} className="px-4 py-2 rounded-lg border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 text-gray-500 dark:text-white/40 text-xs tracking-wider uppercase hover:text-gray-800 dark:hover:text-white hover:border-black/30 dark:hover:border-white/30 transition-all cursor-default">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="relative group">
                        <div className="mac-glass rounded-2xl p-8 transition-transform duration-500 group-hover:scale-[1.02]">
                            {/* Terminal window header */}
                            <div className="flex items-center gap-2 mb-8 pb-4 border-b border-black/5 dark:border-white/5">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-3 h-3 rounded-full mac-button-red"></div>
                                    <div className="w-3 h-3 rounded-full mac-button-yellow"></div>
                                    <div className="w-3 h-3 rounded-full mac-button-green"></div>
                                </div>
                                <span className="text-gray-400 dark:text-white/20 text-[10px] ml-4 tracking-widest">HIGHLIGHTS.SH</span>
                            </div>

                            <div className="space-y-8">
                                {[
                                    { marker: "→", title: "Education", text: "Master's in AI @ IU Berlin", color: "text-blue-500 dark:text-blue-400" },
                                    { marker: "→", title: "Experience", text: "3+ Years in Full-stack Dev", color: "text-purple-500 dark:text-purple-400" },
                                    { marker: "→", title: "Core Tech", text: "Java, Spring, Microservices", color: "text-emerald-600 dark:text-emerald-400" },
                                    { marker: "→", title: "Base", text: "Berlin, Germany", color: "text-orange-600 dark:text-orange-400" },
                                ].map((item, i) => (
                                    <div key={i} className="group/item">
                                        <div className="text-[10px] text-gray-400 dark:text-white/20 uppercase tracking-widest mb-1">{item.title}</div>
                                        <div className="flex items-center gap-3 text-lg">
                                            <span className={`${item.color} font-bold opacity-0 group-hover/item:opacity-100 transition-opacity`}>{item.marker}</span>
                                            <span className="text-gray-700 dark:text-white/80">{item.text}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-12 pt-4 border-t border-black/5 dark:border-white/5 flex justify-between items-center">
                                <span className="text-gray-400 dark:text-white/10 text-[10px] tracking-widest uppercase">System: Optimized</span>
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4].map(i => <div key={i} className="w-1 h-1 rounded-full bg-black/10 dark:bg-white/20"></div>)}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;


