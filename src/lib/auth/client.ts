/**
 * AstroTrinity - Better Auth Client
 * 
 * Cliente de autenticación para usar en componentes React.
 * Provee hooks y funciones para login, registro, sesión, etc.
 */

import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
});

// Exportar funciones individuales para conveniencia
export const {
    signIn,
    signUp,
    signOut,
    useSession,
    getSession,
} = authClient;
