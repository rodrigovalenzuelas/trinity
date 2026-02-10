/**
 * Language Switcher - Selector de idioma
 */
"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { useTransition } from "react";

const languages = [
    { code: "en", label: "English", flag: "🇺🇸" },
    { code: "es", label: "Español", flag: "🇪🇸" },
];

export function LanguageSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    const handleChange = (newLocale: string) => {
        // Replace the locale in the current path
        const segments = pathname.split('/');
        if (segments[1] === 'en' || segments[1] === 'es') {
            segments[1] = newLocale;
        } else {
            segments.splice(1, 0, newLocale);
        }
        const newPath = segments.join('/') || '/';

        startTransition(() => {
            router.push(newPath);
        });
    };

    return (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5">
            <span className="material-symbols-outlined text-gray-400">translate</span>
            <div className="flex gap-2">
                {languages.map((lang) => (
                    <button
                        key={lang.code}
                        onClick={() => handleChange(lang.code)}
                        disabled={isPending}
                        className={`px-3 py-1 rounded-lg text-sm transition-all ${locale === lang.code
                                ? "bg-[var(--primary)]/20 text-[var(--primary)] border border-[var(--primary)]/30"
                                : "text-gray-400 hover:bg-white/5 hover:text-white"
                            } ${isPending ? "opacity-50" : ""}`}
                    >
                        {lang.flag} {lang.code.toUpperCase()}
                    </button>
                ))}
            </div>
        </div>
    );
}
