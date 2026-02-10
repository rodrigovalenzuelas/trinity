// Ambient Background Effects Component
export function AmbientBackground() {
    return (
        <div className="fixed inset-0 pointer-events-none z-0">
            {/* Base Gradient */}
            <div className="absolute top-0 left-0 w-full h-full bg-mystic-gradient" />

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,transparent,black)]" />

            {/* Glowing Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px] mix-blend-screen" />
            <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-purple-900/10 rounded-full blur-[80px] mix-blend-screen" />
        </div>
    );
}
