import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MapPin, Terminal as TerminalIcon } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-transparent text-gray-800 dark:text-white font-mono pb-32 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="text-gray-400 dark:text-white/20 text-xs mb-4 tracking-widest uppercase">
                        06 // Contact
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        Get In <span className="text-gray-400 dark:text-white/40">Touch</span>
                    </h2>
                    <p className="text-gray-500 dark:text-white/40 max-w-xl text-sm mt-4">
                        Interested in working together or have a question? Reach out through the terminal below.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="mac-glass rounded-2xl p-8 border border-black/5 dark:border-white/5">
                            <div className="flex items-center gap-2 mb-8 pb-4 border-b border-black/5 dark:border-white/5">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full mac-button-red"></div>
                                    <div className="w-2.5 h-2.5 rounded-full mac-button-yellow"></div>
                                    <div className="w-2.5 h-2.5 rounded-full mac-button-green"></div>
                                </div>
                                <span className="text-gray-400 dark:text-white/10 text-[9px] ml-4 tracking-widest uppercase font-bold">CONTACTS.JSON</span>
                            </div>
                            
                            <div className="space-y-8">
                                <div className="flex items-center gap-6 group">
                                    <div className="p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-gray-400 dark:text-white/40 group-hover:text-mac-blue group-hover:border-mac-blue/30 transition-all">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-400 dark:text-white/20 uppercase tracking-widest mb-1">Email</p>
                                        <a href="mailto:antonyjees007@gmail.com" className="text-lg font-bold text-gray-800 dark:text-white hover:text-mac-blue transition-colors">
                                            antonyjees007@gmail.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 group">
                                    <div className="p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-gray-400 dark:text-white/40 group-hover:text-mac-blue group-hover:border-mac-blue/30 transition-all">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-400 dark:text-white/20 uppercase tracking-widest mb-1">Location</p>
                                        <p className="text-lg font-bold text-gray-800 dark:text-white">Berlin, Germany</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-md">
                            <h4 className="text-lg font-bold mb-3 text-gray-800 dark:text-white"># Open for Opportunities</h4>
                            <p className="text-gray-500 dark:text-white/40 text-sm leading-relaxed">
                                I am currently available for freelance projects and full-time roles. If you have a project that needs some creative touch, I'd love to hear about it.
                            </p>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <div className="mac-glass rounded-2xl overflow-hidden border border-black/5 dark:border-white/5">
                            <div className="flex items-center justify-between px-6 py-4 border-b border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5">
                                <div className="flex items-center gap-2">
                                    <TerminalIcon size={16} className="text-mac-blue" />
                                    <span className="text-gray-400 dark:text-white/10 text-[9px] tracking-widest uppercase font-bold">SEND_MESSAGE.SH</span>
                                </div>
                                <div className="flex gap-1">
                                    {[1, 2, 3].map(i => <div key={i} className="w-1 h-1 rounded-full bg-black/10 dark:bg-white/10"></div>)}
                                </div>
                            </div>
                            <form className="p-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[10px] font-bold text-gray-400 dark:text-white/20 uppercase mb-2">Name</label>
                                        <input type="text" className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-gray-700 dark:text-white/80 focus:outline-none focus:border-mac-blue/50 focus:bg-black/10 dark:focus:bg-white/10 transition-all text-sm" placeholder="John Doe" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold text-gray-400 dark:text-white/20 uppercase mb-2">Email</label>
                                        <input type="email" className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-gray-700 dark:text-white/80 focus:outline-none focus:border-mac-blue/50 focus:bg-black/10 dark:focus:bg-white/10 transition-all text-sm" placeholder="john@example.com" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold text-gray-400 dark:text-white/20 uppercase mb-2">Subject</label>
                                    <input type="text" className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-gray-700 dark:text-white/80 focus:outline-none focus:border-mac-blue/50 focus:bg-black/10 dark:focus:bg-white/10 transition-all text-sm" placeholder="Project Discussion" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold text-gray-400 dark:text-white/20 uppercase mb-2">Message</label>
                                    <textarea rows="4" className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-gray-700 dark:text-white/80 focus:outline-none focus:border-mac-blue/50 focus:bg-black/10 dark:focus:bg-white/10 transition-all text-sm resize-none" placeholder="Tell me about your project..."></textarea>
                                </div>
                                <button type="submit" className="w-full py-4 bg-gray-900 text-white dark:bg-white dark:text-black font-bold rounded-xl hover:bg-black/90 dark:hover:bg-white/90 transition-all flex items-center justify-center gap-3 shadow-lg dark:shadow-[0_20px_50px_rgba(255,255,255,0.05)] group">
                                    Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
