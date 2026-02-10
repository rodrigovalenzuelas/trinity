/**
 * AstroTrinity - Footer Component
 * Pie de página del sitio de marketing
 */

import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-slate-900 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <span className="text-2xl">🔮</span>
                            <span className="text-xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                                AstroTrinity
                            </span>
                        </Link>
                        <p className="text-slate-400 text-sm max-w-md">
                            Descubre tu destino a través de la fusión de tres antiguos sistemas de sabiduría:
                            Numerología, Astrología China y Astrología Occidental.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Producto</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/features" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">
                                    Características
                                </Link>
                            </li>
                            <li>
                                <Link href="/pricing" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">
                                    Precios
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/privacy" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">
                                    Privacidad
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">
                                    Términos
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} AstroTrinity. Todos los derechos reservados.
                    </p>
                    <div className="flex items-center gap-4">
                        <span className="text-slate-500 text-sm">
                            Hecho con ✨ y código
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
