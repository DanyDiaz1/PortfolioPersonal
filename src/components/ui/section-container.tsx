
import React from 'react';
import clsx from 'clsx';

interface SectionContainerProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

export const SectionContainer: React.FC<SectionContainerProps> = ({ children, className, id }) => {
    return (
        <section id={id} className={clsx("py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto", className)}>
            {children}
        </section>
    );
};
