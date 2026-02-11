import React from "react";

/**
 * SectionContainer Component
 * Wrapper for consistent section spacing and width.
 */
const SectionContainer = ({ id, children, className = "" }) => {
    return (
        <section
            id={id}
            className={`min-h-screen flex items-center justify-center py-20 px-6 ${className}`}
        >
            <div className="max-w-7xl w-full mx-auto">{children}</div>
        </section>
    );
};

export default SectionContainer;
