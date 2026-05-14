import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Menu, X, Terminal } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";

/**
 * Navbar Component
 * MacBook-style clear navigation with glassmorphism.
 */
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isOpen]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "about", to: "about" },
        { name: "experience", to: "experience" },
        { name: "projects", to: "projects" },
        { name: "skills", to: "skills" },
        { name: "contact", to: "contact" },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-500 font-mono ${scrolled
                ? "bg-white/70 dark:bg-black/60 backdrop-blur-xl py-3 border-b border-black/5 dark:border-white/10"
                : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center gap-2 cursor-pointer group">
                    <div className="w-8 h-8 rounded-lg bg-black/5 dark:bg-white/5 flex items-center justify-center border border-black/10 dark:border-white/10 group-hover:border-black/30 dark:group-hover:border-white/30 transition-all">
                        <Terminal size={18} className="text-gray-800 dark:text-white" />
                    </div>
                    <Link to="hero" smooth={true} duration={300} offset={-70}>
                        <span className="text-gray-800 dark:text-white font-bold text-lg tracking-tight">
                            antonyjees
                        </span>
                    </Link>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-1 items-center bg-black/5 dark:bg-white/5 p-1 rounded-xl border border-black/10 dark:border-white/10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.to}
                            smooth={true}
                            duration={300}
                            spy={true}
                            offset={-70}
                            className="text-gray-500 dark:text-white/60 hover:text-gray-800 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-all cursor-pointer text-sm font-mono px-4 py-2 rounded-lg relative"
                            activeClass="text-gray-800 bg-black/10 dark:text-white dark:bg-white/20"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="pl-2 ml-2 border-l border-black/10 dark:border-white/10">
                        <ThemeToggle />
                    </div>
                </div>

                {/* Mobile Menu Icon */}
                <div className="md:hidden flex items-center gap-4">
                    <ThemeToggle />
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-gray-800 dark:text-white p-2 bg-black/5 dark:bg-white/5 rounded-lg border border-black/10 dark:border-white/10"
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full bg-white/95 dark:bg-black/90 backdrop-blur-2xl flex flex-col items-start py-8 px-8 space-y-2 md:hidden border-t border-black/5 dark:border-white/10">
                    {navLinks.map((link, index) => (
                        <Link
                            key={link.name}
                            to={link.to}
                            smooth={true}
                            duration={300}
                            spy={true}
                            offset={-70}
                            onClick={() => setIsOpen(false)}
                            className="text-gray-600 dark:text-white/70 hover:text-gray-800 dark:hover:text-white text-lg font-mono py-3 w-full border-b border-black/5 dark:border-white/5 last:border-0"
                        >
                            <span className="text-gray-400 dark:text-white/30 mr-4">0{index + 1}</span>
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;


