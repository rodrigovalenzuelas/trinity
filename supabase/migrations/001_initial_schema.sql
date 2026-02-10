-- ===========================================
-- AstroTrinity - Better Auth Database Schema
-- ===========================================
-- Ejecutar este SQL en Supabase Studio
-- Panel: SQL Editor -> New Query -> Pegar y ejecutar
-- ===========================================

-- Tabla de usuarios (requerida por Better Auth)
CREATE TABLE IF NOT EXISTS "user" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "name" TEXT,
  "email" TEXT NOT NULL UNIQUE,
  "emailVerified" BOOLEAN NOT NULL DEFAULT FALSE,
  "image" TEXT,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  -- Campos adicionales para AstroTrinity
  "birthDate" TEXT,
  "fullName" TEXT,
  "birthPlace" TEXT
);

-- Tabla de sesiones (requerida por Better Auth)
CREATE TABLE IF NOT EXISTS "session" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "expiresAt" TIMESTAMP NOT NULL,
  "token" TEXT NOT NULL UNIQUE,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "ipAddress" TEXT,
  "userAgent" TEXT,
  "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE
);

-- Tabla de cuentas (para OAuth / proveedores sociales)
CREATE TABLE IF NOT EXISTS "account" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "accountId" TEXT NOT NULL,
  "providerId" TEXT NOT NULL,
  "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "accessToken" TEXT,
  "refreshToken" TEXT,
  "idToken" TEXT,
  "accessTokenExpiresAt" TIMESTAMP,
  "refreshTokenExpiresAt" TIMESTAMP,
  "scope" TEXT,
  "password" TEXT,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Tabla de verificación (para emails, etc.)
CREATE TABLE IF NOT EXISTS "verification" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "identifier" TEXT NOT NULL,
  "value" TEXT NOT NULL,
  "expiresAt" TIMESTAMP NOT NULL,
  "createdAt" TIMESTAMP DEFAULT NOW(),
  "updatedAt" TIMESTAMP DEFAULT NOW()
);

-- ===========================================
-- Tablas adicionales para AstroTrinity
-- ===========================================

-- Perfiles con datos místicos calculados
CREATE TABLE IF NOT EXISTS "profile" (
  "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "birthDate" DATE NOT NULL,
  "birthTime" TIME,
  "birthPlace" TEXT,
  "fullName" TEXT NOT NULL,
  -- Numerología
  "lifePathNumber" INTEGER,
  "expressionNumber" INTEGER,
  "soulNumber" INTEGER,
  "personalityNumber" INTEGER,
  "birthDayNumber" INTEGER,
  -- Zodíaco Chino
  "chineseAnimal" TEXT,
  "chineseElement" TEXT,
  "chineseYinYang" TEXT,
  -- Zodíaco Occidental
  "westernSign" TEXT,
  "westernElement" TEXT,
  "westernModality" TEXT,
  "westernRuler" TEXT,
  -- Trinity Score
  "trinityScoreOverall" INTEGER,
  "trinityScoreData" JSONB,
  -- Timestamps
  "createdAt" TIMESTAMP DEFAULT NOW(),
  "updatedAt" TIMESTAMP DEFAULT NOW(),
  UNIQUE ("userId")
);

-- Reportes comprados
CREATE TABLE IF NOT EXISTS "report" (
  "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "profileId" UUID REFERENCES "profile"("id"),
  "reportType" TEXT NOT NULL, -- 'basic', 'detailed', 'compatibility', 'annual'
  "title" TEXT NOT NULL,
  "data" JSONB NOT NULL,
  "price" DECIMAL(10, 2),
  "currency" TEXT DEFAULT 'USD',
  "purchasedAt" TIMESTAMP,
  "createdAt" TIMESTAMP DEFAULT NOW()
);

-- Reportes de compatibilidad (requiere dos perfiles)
CREATE TABLE IF NOT EXISTS "compatibility_report" (
  "id" UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "profile1Id" UUID REFERENCES "profile"("id"),
  "profile2Name" TEXT NOT NULL,
  "profile2BirthDate" DATE NOT NULL,
  "compatibilityScore" INTEGER,
  "data" JSONB NOT NULL,
  "createdAt" TIMESTAMP DEFAULT NOW()
);

-- Índices para mejor rendimiento
CREATE INDEX IF NOT EXISTS "idx_session_userId" ON "session"("userId");
CREATE INDEX IF NOT EXISTS "idx_session_token" ON "session"("token");
CREATE INDEX IF NOT EXISTS "idx_account_userId" ON "account"("userId");
CREATE INDEX IF NOT EXISTS "idx_profile_userId" ON "profile"("userId");
CREATE INDEX IF NOT EXISTS "idx_report_userId" ON "report"("userId");
