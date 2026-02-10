/**
 * AstroTrinity - Better Auth Server Configuration
 * 
 * Configuración del servidor de autenticación.
 * Este archivo define la instancia de auth que se usa en el servidor.
 */

import { betterAuth } from "better-auth";
import { Pool } from "pg";

// Crear pool de conexión a PostgreSQL (Supabase)
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

export const auth = betterAuth({
    // Base de datos
    database: pool,

    // Configuración del sitio
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,

    // Métodos de autenticación
    emailAndPassword: {
        enabled: true,
        // Requerir verificación de email
        requireEmailVerification: false, // Cambiar a true cuando configures SMTP
    },

    // Configuración de sesión
    session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 días
        updateAge: 60 * 60 * 24, // Actualizar cada día
        cookieCache: {
            enabled: true,
            maxAge: 5 * 60, // 5 minutos
        },
    },

    // Proveedores sociales (opcional - agregar cuando tengas las credenciales)
    // socialProviders: {
    //   google: {
    //     clientId: process.env.GOOGLE_CLIENT_ID!,
    //     clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    //   },
    // },

    // Campos adicionales del usuario (para guardar fecha de nacimiento, nombre, etc.)
    user: {
        additionalFields: {
            birthDate: {
                type: "string",
                required: false,
                input: true,
            },
            fullName: {
                type: "string",
                required: false,
                input: true,
            },
            birthPlace: {
                type: "string",
                required: false,
                input: true,
            },
        },
    },

    // Callbacks
    // databaseHooks: {
    //   user: {
    //     create: {
    //       after: async (user) => {
    //         // Aquí puedes calcular el análisis Trinity cuando se crea un usuario
    //         console.log("User created:", user);
    //       },
    //     },
    //   },
    // },
});

// Tipos para usar en la aplicación
export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.Session.user;
