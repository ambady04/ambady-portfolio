import Reveal from "@/components/effects/Reveal";
import SectionLabel from "@/components/effects/SectionLabel";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

// Code-drawn cover art, one per project, cycled if more are added.
const covers = [
    "bg-[repeating-linear-gradient(90deg,transparent_0_46px,rgb(255_42_31/0.35)_46px_47px),repeating-linear-gradient(0deg,transparent_0_46px,rgb(255_42_31/0.35)_46px_47px),radial-gradient(circle_at_50%_60%,#7a1009,#0a0303_70%)]",
    "bg-[repeating-linear-gradient(45deg,transparent_0_46px,rgb(255_42_31/0.35)_46px_47px),repeating-linear-gradient(-45deg,transparent_0_46px,rgb(255_42_31/0.35)_46px_47px),radial-gradient(circle_at_50%_50%,#7a1009,#0a0303_70%)]",
];

const Projects = () => {
    return (
        <section id="projects">
            <SectionLabel>Projects</SectionLabel>

            {portfolioData.projects.map((project, i) => (
                <article key={project.title} className="grid border-t lg:grid-cols-2">
                    <div
                        aria-hidden
                        className={cn("relative min-h-72", covers[i % covers.length], i % 2 === 1 && "lg:order-2")}
                    >
                        <span className="absolute inset-0 flex items-center justify-center font-display text-[9rem] leading-none md:text-[14rem]">
                            {String(i + 1).padStart(2, "0")}
                        </span>
                    </div>
                    <Reveal className="px-6 py-12 md:px-12 md:py-20">
                        <p className="text-xs uppercase tracking-widest text-primary">{project.label ?? "Period"} / {project.period}</p>
                        <h3 className="mt-4 font-display text-2xl uppercase leading-tight md:text-4xl">{project.title}</h3>
                        {project.summary && (
                            <p className="mt-8 max-w-xl border-t pt-6 text-sm leading-7 text-muted-foreground">{project.summary}</p>
                        )}
                        {project.description && (
                            <ul className="mt-8 text-sm leading-6 text-muted-foreground">
                                {project.description.map((line) => (
                                    <li key={line} className="border-t py-3">{line}</li>
                                ))}
                            </ul>
                        )}
                        {project.links && (
                            <div className="mt-8 flex flex-wrap gap-6">
                                {project.links.map(({ name, href }) => (
                                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="bracket-link">
                                        {name}
                                    </a>
                                ))}
                            </div>
                        )}
                    </Reveal>
                </article>
            ))}

            <div className="border-t px-4 py-12 md:px-8">
                <h3 className="text-xs uppercase tracking-[0.2em] text-primary">More backend work at AlgoBiz</h3>
                <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                    {portfolioData.otherProjects.map((name) => (
                        <li key={name} className="flex items-center gap-3 border-b py-4 text-sm uppercase">
                            <span aria-hidden className="size-1 shrink-0 bg-primary" />
                            {name}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Projects;
