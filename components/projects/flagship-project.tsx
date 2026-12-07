"use client";


import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";



const TECH_STACK = [
    { name: "Python", icon: "/python.svg" },
    { name: "Kafka", icon: "/kafka.svg" },
    { name: "PostgreSQL", icon: "/postgresql.svg" },
    { name: "Docker", icon: "/docker.svg" },
];

export function FlagshipProject() {



    return (
        <section
            onPointerMove={event => {
                if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                const rect = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty('--spot-x', (event.clientX - rect.left) + 'px');
                event.currentTarget.style.setProperty('--spot-y', (event.clientY - rect.top) + 'px');
            }}
            className="flagship relative mb-20 w-full overflow-hidden rounded-2xl"
        >
            {/* Background with gradient + grid pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-chart-3/5" />
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                }}
            />

            <div className="spotlight" aria-hidden="true" />

            {/* Content */}
            <div className="relative flex min-h-[70vh] flex-col items-center justify-center px-8 py-20 text-center">
                {/* Badge */}
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-xs font-medium tracking-wider text-primary uppercase">
                        Projeto em Destaque
                    </span>
                </div>

                {/* Title */}
                <h3 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                    Crypto Market Data Pipeline
                </h3>

                {/* Description */}
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    Ecossistema completo de processamento de dados em tempo real.
                    Monitoramento do mercado de criptomoedas através de conexões
                    <span className="text-foreground font-medium"> WebSocket, Apache Kafka e TA-Lib</span>
                    , com foco em alta escalabilidade, baixa latência e observabilidade profunda via Prometheus e Grafana.
                </p>

                {/* Tech stack */}
                <div className="mt-10 flex items-center gap-6">
                    {TECH_STACK.map((tech) => (
                        <div
                            key={tech.name}
                            className="group/tech flex flex-col items-center gap-2"
                            title={tech.name}
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border/50 bg-background/50 backdrop-blur-sm transition-all duration-300 group-hover/tech:border-primary/30 group-hover/tech:shadow-[0_0_20px_rgba(var(--primary),0.1)]">
                                <Image
                                    src={tech.icon}
                                    alt={tech.name}
                                    width={24}
                                    height={24}
                                    className="h-6 w-6 object-contain"
                                />
                            </div>
                            <span className="text-[10px] font-medium text-muted-foreground tracking-wide">
                                {tech.name}
                            </span>
                        </div>
                    ))}
                </div>

                {/* CTAs */}
                <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
                    <a
                        href="https://github.com/rickluizms/event-driven-crypto-pipeline"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/cta inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90"
                    >
                        Ver Repositório GitHub
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-focus-visible/cta:translate-x-0.5" />
                    </a>

                    <Link
                        href="#projetos"
                        className="inline-flex items-center gap-2 rounded-lg border border-border/50 px-6 py-3 text-sm font-medium text-muted-foreground transition-all duration-300 hover:border-foreground/20 hover:text-foreground"
                    >
                        Outros Projetos
                    </Link>
                </div>
            </div>
        </section>
    );
}
