"use client";

import { Github, Moon, Sun } from "lucide-react";

export function Header() {
    const toggleTheme = () => {
        const dark = document.documentElement.classList.toggle("dark");
        try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* Theme still works without storage. */ }
    };
    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-end gap-3 px-6 py-4">
            <a href="https://github.com/rickluizms" target="_blank" rel="noopener noreferrer" className="rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground" aria-label="GitHub"><Github className="h-5 w-5" /></a>
            <button onClick={toggleTheme} className="theme-toggle relative h-9 w-9 rounded-full text-muted-foreground transition-colors hover:text-foreground" aria-label="Alternar tema">
                <Sun className="theme-sun absolute inset-2 h-5 w-5" /><Moon className="theme-moon absolute inset-2 h-5 w-5" />
            </button>
        </header>
    );
}
