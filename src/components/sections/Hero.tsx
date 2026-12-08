import Wasteland from "@/components/effects/Wasteland";
import { portfolioData } from "@/data/portfolio";

const firstName = portfolioData.name.split(" ")[0].toUpperCase();
// Uneven order so the letters flicker in like a failing sign.
const delays = [0.15, 0.75, 0.35, 0.95, 0.55, 0.25];

const Hero = () => {
    return (
        <section className="relative flex h-svh min-h-[34rem] flex-col justify-between overflow-hidden">
            <Wasteland />

            <h1
                className="relative flex justify-between px-3 pt-16 font-display text-[14.5vw] leading-none md:px-4"
            >
                <span className="sr-only">
                    {portfolioData.fullName} ({portfolioData.name}), Full Stack Developer
                </span>
                {firstName.split("").map((letter, i) => (
                    <span
                        key={i}
                        aria-hidden
                        style={{ animation: `letter-in 0.9s ${delays[i % delays.length]}s both` }}
                    >
                        {letter}
                    </span>
                ))}
            </h1>

            <div className="relative flex flex-col gap-3 px-4 pb-5 text-xs uppercase tracking-widest sm:flex-row sm:items-end sm:justify-between">
                <p>Full stack developer &amp; DevOps / Python, Django, FastAPI, Next.js</p>
                <a href="#about" className="hover:text-primary">
                    ︾ Scroll to explore
                </a>
            </div>
        </section>
    );
};

export default Hero;
