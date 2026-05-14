import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Download, Terminal } from "lucide-react";
import { Link } from "react-scroll";
import antonyJeesImg from "../assets/images/antonyjees.png";

const TypingText = ({ text, delay = 0 }) => {
    const [displayText, setDisplayText] = useState("");
    const [showCursor, setShowCursor] = useState(true);

    useEffect(() => {
        const timeout = setTimeout(() => {
            let i = 0;
            const interval = setInterval(() => {
                if (i < text.length) {
                    setDisplayText(text.substring(0, i + 1));
                    i++;
                } else {
                    clearInterval(interval);
                }
            }, 50);
            return () => clearInterval(interval);
        }, delay);
        return () => clearTimeout(timeout);
    }, [text, delay]);

    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 530);
        return () => clearInterval(cursorInterval);
    }, []);

    return (
        <span>
            {displayText}
            <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`}>_</span>
        </span>
    );
};

const Hero = () => {
    const [bootComplete, setBootComplete] = useState(false);
    const [lines, setLines] = useState([]);

    const bootSequence = [
        { text: "Initializing macOS shell...", delay: 0 },
        { text: "Loading environment variables...", delay: 400 },
        { text: "Connecting to secure node...", delay: 800 },
        { text: "Access granted: antonyjees", delay: 1200 },
        { text: "", delay: 1600 },
    ];

    useEffect(() => {
        bootSequence.forEach((line, index) => {
            setTimeout(() => {
                setLines(prev => [...prev, line.text]);
                if (index === bootSequence.length - 1) {
                    setTimeout(() => setBootComplete(true), 300);
                }
            }, line.delay);
        });
    }, []);

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-300"
        >
            <div className="relative z-10 max-w-6xl mx-auto px-6 pb-12 md:pb-0">
                <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-12 lg:gap-24">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left max-w-2xl font-mono"
                    >
                        {/* Boot sequence */}
                        <div className="mb-8 text-left opacity-40 dark:opacity-40 text-gray-800 dark:text-white">
                            {lines.map((line, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-[10px] mb-1 tracking-wider"
                                >
                                    {line}
                                </motion.div>
                            ))}
                        </div>

                        {bootComplete && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 backdrop-blur-sm">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                    <span className="text-gray-600 dark:text-white/60 text-[10px] uppercase tracking-[0.2em]">
                                        Node Status: Active
                                    </span>
                                </div>

                                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-[1.1]">
                                    <span className="text-gray-400 dark:text-white/30 text-xl md:text-2xl block mb-4">
                                        antonyjees ~ %
                                    </span>
                                    <span className="text-gray-800 dark:text-white">
                                        <TypingText text="Antony Jees" delay={200} />
                                    </span>
                                </h1>

                                <div className="text-gray-600 dark:text-white/60 text-lg md:text-xl mb-12 font-mono leading-relaxed max-w-lg text-center lg:text-left">
                                    <p className="mb-4">
                                        Software Engineer & AI Master's Student building intelligent solutions for the modern web.
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center lg:justify-start justify-center gap-4">
                                    <Link
                                        to="projects"
                                        smooth={true}
                                        duration={500}
                                        className="px-8 py-4 bg-gray-900 text-white dark:bg-white dark:text-black font-bold text-sm rounded-xl hover:bg-black/90 dark:hover:bg-white/90 transition-all cursor-pointer shadow-lg dark:shadow-[0_20px_50px_rgba(255,255,255,0.1)]"
                                    >
                                        View Projects
                                    </Link>

                                    <Link
                                        to="contact"
                                        smooth={true}
                                        duration={500}
                                        className="px-8 py-4 border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 backdrop-blur-md text-gray-800 dark:text-white font-bold text-sm rounded-xl hover:bg-black/10 dark:hover:bg-white/10 transition-all cursor-pointer"
                                    >
                                        Get in Touch
                                    </Link>

                                    <a
                                        href="/Antony_Jees_CV.pdf"
                                        download="Antony_Jees_CV.pdf"
                                        className="px-8 py-4 border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 backdrop-blur-md text-gray-500 dark:text-white/60 hover:text-gray-800 dark:hover:text-white font-bold text-sm rounded-xl hover:bg-black/10 dark:hover:bg-white/10 transition-all cursor-pointer flex items-center gap-2"
                                    >
                                        Download CV <Download size={16} />
                                    </a>
                                </div>

                            </motion.div>
                        )}
                    </motion.div>

                    {/* Profile Image — MacBook Terminal Style */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="relative perspective-1000 animate-float"
                    >
                        {/* Glow effect */}
                        <div className="absolute -inset-4 bg-blue-500/20 dark:bg-blue-400/10 rounded-full blur-3xl opacity-50"></div>
                        
                        <div className="w-64 h-64 md:w-80 md:h-80 mac-glass rounded-2xl p-0.5 relative overflow-hidden group">
                            {/* Terminal window frame */}
                            <div className="absolute top-0 left-0 w-full h-10 bg-black/5 dark:bg-white/5 border-b border-black/5 dark:border-white/10 flex items-center justify-between px-4 z-20">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full mac-button-red shadow-inner"></div>
                                    <div className="w-3 h-3 rounded-full mac-button-yellow shadow-inner"></div>
                                    <div className="w-3 h-3 rounded-full mac-button-green shadow-inner"></div>
                                </div>
                                <div className="text-gray-400 dark:text-white/20 text-[10px] font-mono tracking-widest uppercase">
                                    profile_image.png
                                </div>
                                <div className="w-10"></div> {/* Spacer */}
                            </div>

                            <div className="w-full h-full pt-10 relative z-10 overflow-hidden">
                                <img
                                    src={antonyJeesImg}
                                    alt="Antony Jees"
                                    className="w-full h-full object-cover transition-all duration-700 scale-110 group-hover:scale-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-white/20 dark:from-black/20 via-transparent to-transparent"></div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden lg:flex flex-col items-center gap-4"
            >
                <div className="w-6 h-10 rounded-full border-2 border-black/10 dark:border-white/10 flex justify-center p-2">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-1 h-2 bg-black/30 dark:bg-white/30 rounded-full"
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;


