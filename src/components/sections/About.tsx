import Image from "next/image";
import Reveal from "@/components/effects/Reveal";
import { portfolioData } from "@/data/portfolio";

const About = () => {
    return (
        <section id="about" className="relative grid border-t lg:min-h-screen lg:grid-cols-2">
            <div className="relative h-[75svh] lg:order-2 lg:h-auto">
                <Image
                    src={portfolioData.image}
                    alt={`${portfolioData.fullName}, Full Stack Developer`}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-[50%_20%] brightness-[0.65]"
                />
                <div aria-hidden className="absolute inset-0 bg-primary mix-blend-multiply" />
                <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-background via-transparent via-30% to-background/40 lg:bg-gradient-to-r lg:via-50% lg:to-transparent"
                />
            </div>

            <Reveal className="flex flex-col justify-center px-6 py-16 md:px-12">
                <h2 className="font-display text-5xl uppercase md:text-7xl">Story</h2>
                <p className="mt-6 text-sm uppercase tracking-widest text-primary">{portfolioData.fullName}</p>
                <p className="mt-8 max-w-xl text-sm uppercase leading-7 tracking-wide text-muted-foreground">
                    {portfolioData.summary}
                </p>
                <p className="mt-8 text-xs uppercase tracking-widest">
                    <span aria-hidden className="mr-2 inline-block size-1.5 bg-primary align-middle" />
                    {portfolioData.location}
                </p>
                <div className="mt-8">
                    <a href="#experience" className="bracket-link">
                        Discover more
                    </a>
                </div>
            </Reveal>
        </section>
    );
};

export default About;
