"use client";

import { useEffect, useRef, useState } from "react";
import SectionLabel from "@/components/effects/SectionLabel";
import { portfolioData } from "@/data/portfolio";

const { experience, skills, certifications } = portfolioData;

const stats = [
    { value: "4+", label: "Years", note: "Building full stack applications with Python, Django, FastAPI, React and Next.js." },
    { value: String(experience.length), label: "Roles", note: experience.map((job) => job.company).join(" / ") },
    { value: String(Object.values(skills).flat().length), label: "Technologies", note: "Across languages, frameworks, databases and deployment tools." },
    { value: String(certifications.length), label: "Certifications", note: "Full stack, backend, frontend, DevOps and mobile development." },
];

/** A digit that rolls up to its value, like an odometer. */
function Digit({ value, rolled }: { value: number; rolled: boolean }) {
    return (
        <span className="inline-block h-[1em] overflow-hidden">
            <span
                className="flex flex-col transition-transform duration-[1600ms] ease-out"
                style={{ transform: `translateY(-${rolled ? 10 + value : 0}em)` }}
            >
                {Array.from({ length: 20 }, (_, i) => (
                    <span key={i} className="h-[1em] leading-none">{i % 10}</span>
                ))}
            </span>
        </span>
    );
}

const Stats = () => {
    const ref = useRef<HTMLDivElement>(null);
    const [rolled, setRolled] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setRolled(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.4 },
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section>
            <SectionLabel>Stats</SectionLabel>
            <div ref={ref} className="grid border-t sm:grid-cols-2 lg:grid-cols-4">
                {stats.map(({ value, label, note }) => (
                    <div key={label} className="border-b border-r px-4 py-8">
                        <p className="sr-only">{value}</p>
                        <p aria-hidden className="flex text-7xl leading-none">
                            {value.split("").map((char, i) =>
                                /\d/.test(char) ? (
                                    <Digit key={i} value={Number(char)} rolled={rolled} />
                                ) : (
                                    <span key={i}>{char}</span>
                                ),
                            )}
                        </p>
                        <h3 className="mt-16 text-sm uppercase tracking-widest">{label}</h3>
                        <p className="mt-3 text-xs uppercase leading-5 text-muted-foreground">{note}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Stats;
