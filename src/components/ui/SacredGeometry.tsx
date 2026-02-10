// Sacred Geometry SVG Component
interface SacredGeometryProps {
    className?: string;
}

export function SacredGeometry({ className = "" }: SacredGeometryProps) {
    return (
        <svg
            className={`animate-spin-slow opacity-20 ${className}`}
            viewBox="0 0 100 100"
        >
            {/* Outer Circle */}
            <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.2"
                className="text-primary"
            />

            {/* Upward Triangle */}
            <polygon
                points="50,5 90,85 10,85"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.2"
                className="text-accent-cyan"
            />

            {/* Downward Triangle */}
            <polygon
                points="50,95 10,15 90,15"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.2"
                className="text-accent-gold"
            />

            {/* Inner Circle */}
            <circle
                cx="50"
                cy="50"
                r="25"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.15"
                className="text-white/30"
            />

            {/* Center Point */}
            <circle
                cx="50"
                cy="50"
                r="3"
                fill="currentColor"
                className="text-primary"
            />
        </svg>
    );
}
