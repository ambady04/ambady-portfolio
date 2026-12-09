"use client";

import { useState } from "react";
import SectionLabel from "@/components/effects/SectionLabel";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const { languages, frameworks, databases, tools } = portfolioData.skills;

const notes: Record<string, string> = {
    Python: "Primary language",
    JavaScript: "Web & tooling",
    TypeScript: "Typed frontends",
    Django: "Full-stack framework",
    "Django REST Framework": "REST APIs",
    FastAPI: "Async APIs",
    Celery: "Background jobs",
    WebSockets: "Realtime",
    React: "UI library",
    "Next.js": "App Router, SSR",
    PostgreSQL: "Primary database",
    MySQL: "Relational",
    Redis: "Cache & queues",
    Docker: "Containers",
    Git: "Version control",
    "GitLab CI/CD": "Pipelines",
    "AWS EC2": "Cloud servers",
    Nginx: "Reverse proxy",
    Gunicorn: "WSGI server",
};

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
                            "relative cursor-pointer border-r px-4 py-5 text-left text-xs uppercase tracking-widest transition-colors",
                            i === active ? "bg-[#b3140c] text-white" : "hover:bg-foreground/5",
                        )}
                    >
                        {title}
                        <span className="float-right">{String(skills.length).padStart(2, "0")}</span>
                    </button>
                ))}
            </div>

            <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_80%_50%,rgb(255_42_31/0.18),transparent_60%)] px-4 py-14 md:min-h-[30rem] md:px-8">
                <span
                    aria-hidden
                    className="pointer-events-none absolute -right-4 -top-6 select-none font-display text-[32vw] leading-none text-transparent [-webkit-text-stroke:1px_rgb(255_42_31/0.18)] md:text-[20rem]"
                >
                    {String(active + 1).padStart(2, "0")}
                </span>

                <div className="relative flex items-end justify-between gap-6">
                    <h3 className="font-display text-[8vw] uppercase leading-none text-[#c2160d] md:text-6xl">
                        {category.title}
                    </h3>
                    <span className="hidden text-xs uppercase tracking-widest text-muted-foreground sm:block">
                        {String(category.skills.length).padStart(2, "0")} tools / {String(active + 1).padStart(2, "0")} of {String(categories.length).padStart(2, "0")}
                    </span>
                </div>

                <ul key={category.title} className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {category.skills.map((skill, i) => (
                        <li
                            key={skill}
                            className="animate-in fade-in slide-in-from-bottom-2 fill-mode-both group relative overflow-hidden border bg-background/40 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c2160d] hover:bg-[#b3140c]/15"
                            style={{ animationDelay: `${i * 60}ms` }}
                        >
                            <span aria-hidden className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-[#c2160d] transition-transform duration-300 group-hover:scale-y-100" />
                            <div className="flex items-start justify-between text-xs tracking-widest text-muted-foreground">
                                <span>{String(i + 1).padStart(2, "0")}</span>
                                <span aria-hidden className="text-[#c2160d] transition-transform duration-300 group-hover:rotate-90">+</span>
                            </div>
                            <p className="mt-6 font-display text-xl uppercase leading-tight md:text-2xl">{skill}</p>
                            {notes[skill] && (
                                <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{notes[skill]}</p>
                            )}
                        </li>
                    ))}
                </ul>
            </div>

            <div aria-hidden className="overflow-hidden border-t py-6">
                <div className="flex w-max items-center" style={{ animation: "marquee 45s linear infinite" }}>
                    {[...allSkills, ...allSkills].map((skill, i) => (
                        <span key={i} className="flex items-center whitespace-nowrap font-display text-3xl uppercase md:text-5xl">
                            <span className={i % 2 ? "px-6 text-foreground/20" : "px-6 text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.3)]"}>
                                {skill}
                            </span>
                            <span className="text-[#b3140c]">✦</span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
