"use client";


import { Reveal } from "@/components/ui/reveal";
import { experiences } from "@/lib/mock-data";

export function Experience() {



    return (
        <section
            className="mx-auto max-w-7xl px-6 mb-24 min-h-screen flex flex-col justify-center"
            id="experiencias"
        >
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                Experiências
            </h2>

            <div className="mt-10 relative">
                {/* Timeline line */}
                <div className="absolute left-0 top-0 bottom-0 w-px bg-border/60 hidden md:block" />

                <div className="space-y-12 md:pl-10">
                    {experiences.map((exp, i) => (
                        <Reveal key={i} className="relative group">
                            {/* Timeline dot */}
                            <div className="absolute -left-10 top-1.5 hidden md:flex h-3 w-3 items-center justify-center">
                                <div className="h-2 w-2 rounded-full bg-primary/40 transition-colors duration-300 group-hover:bg-primary" />
                            </div>

                            <div className="space-y-3">
                                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                                    <h3 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                                        {exp.role}
                                    </h3>
                                    <span className="text-sm text-muted-foreground">
                                        {exp.period}
                                    </span>
                                </div>

                                <p className="text-sm font-medium text-primary">
                                    {exp.company}
                                </p>

                                <p className="text-sm leading-relaxed text-muted-foreground max-w-2xl">
                                    {exp.description}
                                </p>

                                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                                    {exp.techs.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs text-muted-foreground"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
