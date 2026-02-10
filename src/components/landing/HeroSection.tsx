// Hero Section Component
import Link from "next/link";
import { SacredGeometry } from "@/components/ui";

export function HeroSection() {
    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
            {/* Floating Numbers & Sacred Geometry Background */}
            <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center opacity-30 md:opacity-50">
                <div className="absolute top-1/4 left-1/4 text-8xl font-thin text-white/5 animate-float blur-sm">3</div>
                <div className="absolute bottom-1/3 right-1/4 text-9xl font-thin text-white/5 animate-float-delayed blur-sm">7</div>
                <div className="absolute top-1/3 right-1/3 text-6xl font-thin text-white/5 animate-float blur-md">9</div>
                <SacredGeometry className="absolute w-[800px] h-[800px]" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-8">
                {/* Version Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] animate-pulse" />
                    <span className="text-xs font-medium tracking-widest text-gray-300 uppercase">
                        Version 2.0 Now Live
                    </span>
                </div>

                {/* Main Title */}
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 drop-shadow-2xl">
                    UNLOCK THE <br />
                    <span className="text-gradient-gold">CODE</span> OF SOUL
                </h1>

                {/* Subtitle */}
                <p className="text-lg md:text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
                    Ancient wisdom meets modern algorithms. Decode the vibrational frequency of your existence and align with your cosmic path.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full justify-center">
                    <Link
                        href="/onboarding"
                        className="relative flex items-center justify-center h-14 px-8 rounded-lg bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white text-base font-bold tracking-wide transition-all hover:scale-105 shadow-neon-purple overflow-hidden group"
                    >
                        <span className="z-10 flex items-center gap-2">
                            Calculate Your Trinity Score
                            <span className="material-symbols-outlined">auto_awesome</span>
                        </span>
                    </Link>
                    <Link
                        href="#features"
                        className="flex items-center justify-center h-14 px-8 rounded-lg bg-transparent border border-white/20 hover:bg-white/5 text-white text-base font-bold tracking-wide transition-all hover:border-[var(--primary)]/50"
                    >
                        Explore Methodology
                    </Link>
                </div>

                {/* Stats */}
                <div className="mt-16 flex items-center gap-8 text-white/30 text-sm font-mono">
                    <div className="flex flex-col items-center">
                        <span className="text-2xl font-bold text-white mb-1">10k+</span>
                        <span>Readings</span>
                    </div>
                    <div className="h-8 w-px bg-white/10" />
                    <div className="flex flex-col items-center">
                        <span className="text-2xl font-bold text-white mb-1">98%</span>
                        <span>Accuracy</span>
                    </div>
                    <div className="h-8 w-px bg-white/10" />
                    <div className="flex flex-col items-center">
                        <span className="text-2xl font-bold text-white mb-1">4.9</span>
                        <span>Rating</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
