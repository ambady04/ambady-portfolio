import { portfolioData } from "@/data/portfolio";

const Footer = () => {
    return (
        <footer className="flex flex-col items-center justify-between gap-4 border-t px-4 py-8 text-xs uppercase tracking-widest text-muted-foreground md:flex-row">
            <p>© {new Date().getFullYear()} {portfolioData.name}</p>
            <div className="flex gap-4">
                <a href={portfolioData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="bracket-link">LinkedIn</a>
                <a href={portfolioData.socialLinks.github} target="_blank" rel="noopener noreferrer" className="bracket-link">GitHub</a>
            </div>
        </footer>
    );
};

export default Footer;
