"use client";

import { useState } from "react";
import SectionLabel from "@/components/effects/SectionLabel";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const { languages, frameworks, databases, tools } = portfolioData.skills;

const categories = [
    { title: "Languages", skills: languages },
    { title: "Frameworks", skills: frameworks },
    { title: "Databases", skills: databases },
    { title: "Tools", skills: tools },
];

const allSkills = categories.flatMap((category) => category.skills);

const Skills = () => {
    const [active, setActive] = useState(0);
    const category = categories[active];

    return (
        <section id="skills">
            <SectionLabel>Arsenal</SectionLabel>

            <div className="grid grid-cols-2 border-y md:grid-cols-4">
                {categories.map(({ title, skills }, i) => (
                    <button
                        key={title}
                        type="button"
                        aria-pressed={i === active}
                        onClick={() => setActive(i)}
                        className={cn(
                            "cursor-pointer border-r px-4 py-5 text-left text-xs uppercase tracking-widest transition-colors",
                            i === active ? "bg-primary text-black" : "hover:bg-foreground/5",
                        )}
                    >
                        {title}
                        <span className="float-right">{String(skills.length).padStart(2, "0")}</span>
                    </button>
                ))}
            </div>

            <div className="bg-[radial-gradient(ellipse_at_80%_50%,rgb(255_42_31/0.18),transparent_60%)] px-4 py-14 md:min-h-[26rem] md:px-8">
                <h3 className="font-display text-[8vw] uppercase leading-none text-primary md:text-6xl">
                    {category.title}
                </h3>
                <ul key={category.title} className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                    {category.skills.map((skill, i) => (
                        <li
                            key={skill}
                            className="animate-in fade-in slide-in-from-bottom-2 fill-mode-both flex justify-between gap-4 border-b py-4 text-sm uppercase"
                            style={{ animationDelay: `${i * 40}ms` }}
                        >
                            {skill}
                            <span aria-hidden className="text-muted-foreground">+</span>
                        </li>
                    ))}
                </ul>
            </div>

            <div aria-hidden className="overflow-hidden border-t py-6">
                <div className="flex w-max" style={{ animation: "marquee 45s linear infinite" }}>
                    {[...allSkills, ...allSkills].map((skill, i) => (
                        <span key={i} className="whitespace-nowrap px-6 font-display text-3xl uppercase text-foreground/20 md:text-5xl">
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
