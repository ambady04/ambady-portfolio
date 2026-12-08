"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "Story", href: "#about" },
    { name: "Arsenal", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
];

const socials = [
    { name: "GitHub", href: portfolioData.socialLinks.github },
    { name: "LinkedIn", href: portfolioData.socialLinks.linkedin },
];

const Navbar = () => {
    const [active, setActive] = useState("");
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
            const current = [...navLinks].reverse().find(({ href }) => {
                const section = document.querySelector(href);
                return section && section.getBoundingClientRect().top <= window.innerHeight / 2;
            });
            setActive(current?.href ?? "");
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-50 text-xs uppercase tracking-widest transition-colors",
                (scrolled || isOpen) && "bg-background",
            )}
        >
            <nav className="mx-4 flex h-12 items-center justify-between border-b">
                <ul className="hidden gap-5 lg:flex">
                    {navLinks.map(({ name, href }) => (
                        <li key={href}>
                            <a href={href} className="flex items-center gap-2 hover:text-primary">
                                {active === href && <span aria-hidden className="size-1.5 bg-primary" />}
                                {name}
                            </a>
                        </li>
                    ))}
                </ul>

                <a href="#" className="font-display text-sm xl:absolute xl:left-1/2 xl:-translate-x-1/2">
                    AMBADY
                </a>

                <ul className="hidden gap-5 lg:flex">
                    {socials.map(({ name, href }) => (
                        <li key={name}>
                            <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                                {name}
                            </a>
                        </li>
                    ))}
                </ul>

                <button
                    type="button"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen(!isOpen)}
                    className="cursor-pointer lg:hidden"
                >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </nav>

            {isOpen && (
                <ul className="h-[calc(100svh-3rem)] bg-background px-4 lg:hidden">
                    {[...navLinks, ...socials].map(({ name, href }) => (
                        <li key={name} className="border-b">
                            <a href={href} onClick={() => setIsOpen(false)} className="block py-5 text-lg hover:text-primary">
                                {name}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    );
};

export default Navbar;
