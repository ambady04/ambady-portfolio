"use client";

import { useSyncExternalStore } from "react";
import { portfolioData } from "@/data/portfolio";

const currentYear = () => new Date().getFullYear();
const noSubscription = () => () => {};

const Footer = () => {
    // The page is prerendered at build time, so re-read the year in the visitor's browser.
    const year = useSyncExternalStore(noSubscription, currentYear, currentYear);

    return (
        <footer className="flex flex-col items-center justify-between gap-4 border-t px-4 py-8 text-xs uppercase tracking-widest text-muted-foreground md:flex-row">
            <p className="flex items-center gap-2">
                <span className="font-[Arial,sans-serif] text-lg leading-none">©</span>
                {year} {portfolioData.name}
            </p>
            <div className="flex gap-4">
                <a href={portfolioData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="bracket-link">LinkedIn</a>
                <a href={portfolioData.socialLinks.github} target="_blank" rel="noopener noreferrer" className="bracket-link">GitHub</a>
            </div>
        </footer>
    );
};

export default Footer;
