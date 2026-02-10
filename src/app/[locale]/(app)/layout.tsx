/**
 * App Layout - Layout compartido para todas las páginas de la aplicación
 * Incluye: Sidebar, Footer, y AmbientBackground
 */
import { Sidebar, Footer } from "@/components/layout";
import { AmbientBackground } from "@/components/ui";

export default function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="relative min-h-screen flex flex-col">
            <AmbientBackground />
            <Sidebar />
            <main className="flex-grow z-10 pt-8 pb-20 md:pb-12 px-6 md:ml-64">
                <div className="max-w-6xl mx-auto">
                    {children}
                </div>
            </main>
            <Footer />
        </div>
    );
}
