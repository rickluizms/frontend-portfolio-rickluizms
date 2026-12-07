"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

type RevealProps = HTMLAttributes<HTMLElement> & { as?: "div" | "section" };

export function Reveal({ as: Tag = "div", children, ...props }: RevealProps) {
    const ref = useRef<HTMLElement>(null);
    useEffect(() => {
        const element = ref.current;
        if (!element || !window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
                element.classList.add("reveal-enter");
            }
        });
        const reduced = matchMedia("(prefers-reduced-motion: reduce)");
        const cancel = () => { if (reduced.matches) element.classList.remove("reveal-enter"); };
        reduced.addEventListener("change", cancel);
        observer.observe(element);
        return () => { observer.disconnect(); element.classList.remove("reveal-enter"); reduced.removeEventListener("change", cancel); };
    }, []);
    return <Tag {...props} ref={ref as React.Ref<HTMLDivElement>}>{children}</Tag>;
}
