// Glass Card Component
import { ReactNode } from "react";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
}

export function GlassCard({ children, className = "", hover = true }: GlassCardProps) {
    return (
        <div
            className={`
        glass-card p-8 rounded-2xl 
        border-t border-t-white/10 
        ${hover ? "hover:bg-white/5 transition-all duration-300 hover:-translate-y-2" : ""}
        ${className}
      `}
        >
            {children}
        </div>
    );
}
