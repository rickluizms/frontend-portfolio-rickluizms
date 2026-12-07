"use client";

import { useEffect, useRef, useState } from "react";
import { aboutSections } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const ids = ["engenharia-de-dados", "modelagem-data-warehouse", "automacao-integracao", "ia-aplicada-a-dados"];

export function About() {
    const root = useRef<HTMLElement>(null);
    const [active, setActive] = useState(0);
    useEffect(() => {
        const section = root.current;
        if (!section) return;
        const headings = [...section.querySelectorAll<HTMLElement>("h3[id]")];
        let frame = 0;
        const update = () => {
            frame = 0;
            const bounds = section.getBoundingClientRect();
            const line = innerHeight / 3;
            if (bounds.bottom < line || bounds.top > line) return;
            let selected = 0;
            headings.forEach((heading, index) => { if (heading.getBoundingClientRect().top <= line) selected = index; });
            setActive(selected);
        };
        const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
        const observer = new IntersectionObserver(schedule, { rootMargin: "-32% 0px -66% 0px" });
        headings.forEach(heading => observer.observe(heading));
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        schedule();
        return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
    }, []);
    return (
        <section ref={root} id="about" className="mx-auto mb-24 max-w-7xl px-6">
            <div className="grid items-start gap-10 md:grid-cols-[1fr_1.8fr]">
                <div className="md:sticky md:top-24">
                    <h2 className="text-3xl font-bold tracking-tight">Sobre mim:</h2>
                    <nav aria-label="Especialidades" className="mt-8 flex flex-wrap gap-1 md:flex-col md:gap-2">
                        {aboutSections.map((section, index) => (
                            <a key={ids[index]} href={`#${ids[index]}`} aria-current={active === index ? "location" : undefined}
                                onClick={event => {
                                    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                                    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                                    event.preventDefault();
                                    const target = document.getElementById(ids[index]);
                                    history.pushState(null, "", `#${ids[index]}`);
                                    target?.focus({ preventScroll: true });
                                    target?.scrollIntoView({ behavior: "smooth", block: "start" });
                                }}
                                className={cn("rounded-lg border-l-2 px-4 py-3 text-sm font-medium transition-colors duration-200 md:rounded-none md:rounded-r-lg", active === index ? "border-primary bg-muted text-foreground" : "border-transparent text-muted-foreground hover:bg-muted/50 hover:text-foreground")}>
                                {section.title}
                            </a>
                        ))}
                    </nav>
                </div>
                <div className="space-y-16">
                    {aboutSections.map((section, index) => (
                        <article key={ids[index]} className="rounded-2xl border border-border/50 bg-background py-8 sm:p-8">
                            <h3 id={ids[index]} tabIndex={-1} className="scroll-mt-24 text-2xl font-bold tracking-tight sm:text-3xl">{section.title}</h3>
                            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{section.overview}</p>
                            <ul className="mt-8 space-y-4">{section.activities.map(activity => <li key={activity} className="border-l-2 border-primary/30 pl-4 text-sm text-foreground sm:text-base">{activity}</li>)}</ul>
                            <p className="mt-8 text-sm font-medium uppercase tracking-wide text-muted-foreground"><span className="text-primary">↳</span> {section.result}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
