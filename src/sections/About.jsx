import React from "react";
import { motion } from "framer-motion";
import SectionContainer from "../components/layout/SectionContainer"; // Check if index.js export works or direct import

// Fallback if index.js export is not working or to be safe
// Actually I created components/layout/SectionContainer.jsx
// I should use direct import or ensure index.js is correct.

const About = () => {
    return (
        <section id="about" className="py-20 bg-black text-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
                >
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            About <span className="text-blue-500">Me</span>
                        </h2>
                        <div className="h-1 w-20 bg-blue-500 mb-8 rounded-full"></div>

                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            I am a passionate <span className="text-blue-400 font-semibold">Software Engineer</span> and <span className="text-purple-400 font-semibold">AI Master's Student</span> based in Berlin.
                            With over 3 years of professional experience, I specialize in building scalable backend systems and intelligent solutions.
                        </p>

                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            My journey began with a BSc in Computer Science, and I have since contributed to major projects in Logistics, Low Code Platforms, and Hospitality sectors.
                            I am deeply interested in distributed systems, cloud computing, and the intersection of AI with traditional software engineering.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-8">
                            {["Backend Development", "Artificial Intelligence", "Cloud Architecture", "System Design"].map((item) => (
                                <span key={item} className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-2xl opacity-20"></div>
                        <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
                            <h3 className="text-xl font-bold mb-4 text-white">Quick Highlights</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <span className="w-2 h-2 mt-2 rounded-full bg-blue-500"></span>
                                    <span className="text-gray-300">Master's in AI at IU International University</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-2 h-2 mt-2 rounded-full bg-purple-500"></span>
                                    <span className="text-gray-300">3+ Years of Experience as Software Engineer</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-2 h-2 mt-2 rounded-full bg-indigo-500"></span>
                                    <span className="text-gray-300">Expertise in Java, Spring Boot, and Microservices</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-2 h-2 mt-2 rounded-full bg-pink-500"></span>
                                    <span className="text-gray-300">Located in Berlin, Germany</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
