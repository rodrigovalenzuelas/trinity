/**
 * Sidebar - Navegación lateral para el dashboard
 */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Sidebar() {
    const t = useTranslations('nav');
    const pathname = usePathname();
    const [isCollapsed, setIsCollapsed] = useState(false);

    const navItems = [
        { href: "/dashboard", icon: "dashboard", label: t('dashboard') },
        { href: "/daily-reading", icon: "wb_sunny", label: t('dailyReading') },
        { href: "/compatibility", icon: "favorite", label: t('compatibility') },
        { href: "/moon-phase", icon: "dark_mode", label: t('moonPhase') },
        { href: "/ask-celeste", icon: "smart_toy", label: t('askCeleste') },
        { href: "/report", icon: "description", label: t('report') },
    ];

    const bottomItems = [
        { href: "/profile", icon: "person", label: t('profile') },
        { href: "/settings", icon: "settings", label: t('settings') },
    ];

    // Check if path matches (ignore locale prefix)
    const isActive = (href: string) => {
        const pathWithoutLocale = pathname.replace(/^\/(en|es)/, '');
        return pathWithoutLocale === href || pathWithoutLocale.startsWith(href + '/');
    };

    return (
        <>
            {/* Desktop Sidebar */}
            <aside
                className={`hidden md:flex flex-col fixed left-0 top-0 h-screen bg-black/40 backdrop-blur-xl border-r border-white/10 z-40 transition-all duration-300 ${isCollapsed ? "w-20" : "w-64"
                    }`}
            >
                {/* Logo */}
                <div className="p-6 border-b border-white/10">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent-cyan)] flex items-center justify-center">
                            <span className="material-symbols-outlined text-white">all_inclusive</span>
                        </div>
                        {!isCollapsed && (
                            <span className="text-xl font-bold text-white">Trinity</span>
                        )}
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active
                                    ? "bg-[var(--primary)]/20 text-[var(--primary)] border border-[var(--primary)]/30"
                                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <span className={`material-symbols-outlined ${active ? "text-[var(--primary)]" : ""}`}>
                                    {item.icon}
                                </span>
                                {!isCollapsed && <span>{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Items */}
                <div className="p-4 border-t border-white/10 space-y-2">
                    {/* Language Switcher */}
                    {!isCollapsed && <LanguageSwitcher />}

                    {bottomItems.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active
                                    ? "bg-[var(--primary)]/20 text-[var(--primary)]"
                                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <span className="material-symbols-outlined">{item.icon}</span>
                                {!isCollapsed && <span>{item.label}</span>}
                            </Link>
                        );
                    })}

                    {/* Collapse Toggle */}
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all"
                    >
                        <span className="material-symbols-outlined">
                            {isCollapsed ? "chevron_right" : "chevron_left"}
                        </span>
                        {!isCollapsed && <span>{t('collapse')}</span>}
                    </button>
                </div>
            </aside>

            {/* Mobile Bottom Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/10 z-40 px-4 py-2">
                <div className="flex justify-around">
                    {navItems.slice(0, 5).map((item) => {
                        const active = isActive(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${active ? "text-[var(--primary)]" : "text-gray-400"
                                    }`}
                            >
                                <span className="material-symbols-outlined text-xl">{item.icon}</span>
                                <span className="text-xs">{item.label.split(" ")[0]}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}
