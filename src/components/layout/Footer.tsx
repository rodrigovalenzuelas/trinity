// Footer Component
import Link from "next/link";

export function Footer() {
    return (
        <footer className="glass-header border-t border-white/5 py-12 mt-auto z-10">
            <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">all_inclusive</span>
                    <span className="font-bold tracking-widest text-lg text-white">TRINITY</span>
                </div>

                {/* Links */}
                <div className="flex gap-8 text-sm text-gray-400">
                    <Link href="/privacy" className="hover:text-white transition-colors">
                        Privacy Policy
                    </Link>
                    <Link href="/terms" className="hover:text-white transition-colors">
                        Terms of Service
                    </Link>
                    <Link href="/contact" className="hover:text-white transition-colors">
                        Contact
                    </Link>
                </div>

                {/* Social Icons */}
                <div className="flex gap-4">
                    <a
                        href="https://twitter.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                    >
                        <span className="text-lg font-bold">𝕏</span>
                    </a>
                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                    >
                        <span className="text-lg font-bold">Ig</span>
                    </a>
                </div>
            </div>

            <div className="text-center mt-8 text-xs text-gray-600">
                © {new Date().getFullYear()} Trinity. All universal rights reserved.
            </div>
        </footer>
    );
}
