"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { HERO_SUFFIXES } from "@/lib/mock-data";

const Silk = dynamic(() => import("./silk-background"), { ssr: false });

export function Hero() {
    const section = useRef<HTMLElement>(null);
    const [suffix, setSuffix] = useState(HERO_SUFFIXES[0]);
    const [paused, setPaused] = useState(false);
    const [active, setActive] = useState(false);
    const [eligible, setEligible] = useState(false);
    const typing = useRef({ index: 0, count: HERO_SUFFIXES[0].length, deleting: true, delay: 2369 });

    useEffect(() => {
        const reduced = matchMedia("(prefers-reduced-motion: reduce)");
        const fine = matchMedia("(hover: hover) and (pointer: fine)");
        let visible = false;
        const update = () => {
            setActive(visible && !document.hidden && !reduced.matches);
            setEligible(visible && !document.hidden && !reduced.matches && fine.matches);
        };
        const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
        if (section.current) observer.observe(section.current);
        document.addEventListener("visibilitychange", update);
        reduced.addEventListener("change", update);
        fine.addEventListener("change", update);
        return () => {
            observer.disconnect();
            document.removeEventListener("visibilitychange", update);
            reduced.removeEventListener("change", update);
            fine.removeEventListener("change", update);
        };
    }, []);

    useEffect(() => {
        if (!active || paused) return;
        let timer: ReturnType<typeof setTimeout>;
        const tick = () => {
            const state = typing.current;
            const text = HERO_SUFFIXES[state.index];
            state.count += state.deleting ? -1 : 1;
            setSuffix(text.slice(0, state.count));
            state.delay = 111;
            if (state.count === 0) {
                state.index = (state.index + 1) % HERO_SUFFIXES.length;
                state.deleting = false;
                state.delay = 639;
            } else if (state.count === text.length) {
                state.deleting = true;
                state.delay = 2369;
            }
            timer = setTimeout(tick, state.delay);
        };
        timer = setTimeout(tick, typing.current.delay);
        return () => clearTimeout(timer);
    }, [active, paused]);

    return (
        <section ref={section} className="hero relative isolate flex min-h-screen items-center justify-center overflow-hidden px-6">
            <div className="hero-texture" aria-hidden="true">
                {eligible && <Silk speed={0.5} scale={0.65} glow={0} ripple={0.1} noiseIntensity={0.15} clickRipple={false} intro={false} interactionStrength={0.15} paused={paused || !active} />}
            </div>
            <div className="relative w-full max-w-5xl text-center">
                <h1 className="hero-title text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
                    <span className="sr-only">Olá, eu sou o Luiz!</span>
                    <span aria-hidden="true" className="hero-typing">Olá, eu sou {suffix}<span className={`ml-1 inline-block h-[1em] w-[3px] align-middle bg-primary ${paused || !active ? "" : "animate-blink"}`} /></span>
                    <span aria-hidden="true" className="hero-stable">Olá, eu sou o Luiz!</span>
                </h1>
                <p className="mt-6 text-lg text-muted-foreground sm:text-xl md:text-2xl">Bem vindo ao meu portfólio</p>
                <button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} className="hero-pause mt-8 inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs text-muted-foreground transition-colors hover:text-foreground">
                    {paused ? <Play size={14} /> : <Pause size={14} />}
                    {paused ? "Retomar animações" : "Pausar animações"}
                </button>
            </div>
        </section>
    );
}
