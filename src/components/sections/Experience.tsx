import Reveal from "@/components/effects/Reveal";
import SectionLabel from "@/components/effects/SectionLabel";
import { portfolioData } from "@/data/portfolio";

const Experience = () => {
    return (
        <section id="experience">
            <SectionLabel>Experience</SectionLabel>

            {portfolioData.experience.map((job) => (
                <article key={job.company} className="border-t px-4 py-12 md:px-8 md:py-16">
                    <Reveal className="grid gap-8 lg:grid-cols-2">
                        <div>
                            <p aria-hidden className="text-7xl tracking-tighter md:text-9xl">
                                {job.period.match(/\d{4}/)?.[0]}
                            </p>
                            <p className="mt-3 text-xs uppercase tracking-widest text-primary">{job.period}</p>
                        </div>
                        <div>
                            <h3 className="font-display text-2xl uppercase md:text-3xl">{job.company}</h3>
                            <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                                {job.role} / {job.location}
                            </p>
                            <ul className="mt-6 space-y-3 text-sm leading-6 text-muted-foreground">
                                {job.description.map((line) => (
                                    <li key={line} className="flex gap-3">
                                        <span aria-hidden className="mt-2.5 size-1 shrink-0 bg-primary" />
                                        {line}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                </article>
            ))}
        </section>
    );
};

export default Experience;
