import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../ThemeContext';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="group relative p-2 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 transition-all duration-300 overflow-hidden"
            aria-label="Toggle Theme"
        >
            <div className="relative z-10 flex items-center justify-center">
                {theme === 'light' ? (
                    <Moon size={18} className="text-gray-700 transition-transform duration-500 group-hover:rotate-12" />
                ) : (
                    <Sun size={18} className="text-yellow-400 transition-transform duration-500 group-hover:rotate-45" />
                )}
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 dark:from-black/0 dark:via-black/5 dark:to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
    );
};

export default ThemeToggle;
