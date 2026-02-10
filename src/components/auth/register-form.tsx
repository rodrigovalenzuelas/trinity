"use client";

/**
 * AstroTrinity - Formulario de Registro
 * Incluye campo de fecha de nacimiento para cálculos místicos
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth/client";

export function RegisterForm() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
        fullName: "",
        birthDate: "",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        // Validaciones
        if (formData.password !== formData.confirmPassword) {
            setError("Las contraseñas no coinciden");
            return;
        }

        if (formData.password.length < 8) {
            setError("La contraseña debe tener al menos 8 caracteres");
            return;
        }

        if (!formData.birthDate) {
            setError("La fecha de nacimiento es requerida para tu análisis místico");
            return;
        }

        setLoading(true);

        try {
            const result = await signUp.email({
                email: formData.email,
                password: formData.password,
                name: formData.fullName,
            });

            if (result.error) {
                setError(result.error.message || "Error al crear la cuenta");
            } else {
                // TODO: Después del registro, guardar birthDate en el perfil
                // Esto se puede hacer con una llamada adicional a la API
                // Por ahora redirigir al onboarding donde se puede completar
                router.push("/dashboard");
            }
        } catch (err) {
            setError("Error al conectar con el servidor");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm">
                    {error}
                </div>
            )}

            <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-300 mb-2">
                    Nombre Completo
                </label>
                <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg 
                     text-white placeholder-slate-500 
                     focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500
                     transition-all duration-200"
                    placeholder="Tu nombre completo"
                />
                <p className="text-xs text-slate-500 mt-1">
                    Usado para calcular tu Número de Expresión
                </p>
            </div>

            <div>
                <label htmlFor="birthDate" className="block text-sm font-medium text-slate-300 mb-2">
                    Fecha de Nacimiento ✨
                </label>
                <input
                    id="birthDate"
                    name="birthDate"
                    type="date"
                    value={formData.birthDate}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg 
                     text-white placeholder-slate-500 
                     focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500
                     transition-all duration-200"
                />
                <p className="text-xs text-slate-500 mt-1">
                    Esencial para tu análisis numerológico y astrológico
                </p>
            </div>

            <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    Email
                </label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg 
                     text-white placeholder-slate-500 
                     focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500
                     transition-all duration-200"
                    placeholder="tu@email.com"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                        Contraseña
                    </label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg 
                       text-white placeholder-slate-500 
                       focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500
                       transition-all duration-200"
                        placeholder="••••••••"
                    />
                </div>

                <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-300 mb-2">
                        Confirmar
                    </label>
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg 
                       text-white placeholder-slate-500 
                       focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500
                       transition-all duration-200"
                        placeholder="••••••••"
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-gradient-to-r from-amber-500 to-orange-600 
                   hover:from-amber-600 hover:to-orange-700
                   text-white font-semibold rounded-lg shadow-lg shadow-amber-500/25
                   focus:outline-none focus:ring-2 focus:ring-amber-500/50
                   disabled:opacity-50 disabled:cursor-not-allowed
                   transition-all duration-200"
            >
                {loading ? (
                    <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Creando tu perfil...
                    </span>
                ) : (
                    "Crear Mi Perfil Cósmico ✨"
                )}
            </button>
        </form>
    );
}
