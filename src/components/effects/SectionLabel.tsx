export default function SectionLabel({ children }: { children: string }) {
    return (
        <div className="relative border-t px-4 py-6 text-center">
            <span aria-hidden className="absolute -top-px left-4 h-px w-3 bg-foreground" />
            <span aria-hidden className="absolute -top-px right-4 h-px w-3 bg-foreground" />
            <h2 className="text-sm uppercase tracking-[0.2em]">{children}</h2>
        </div>
    );
}
