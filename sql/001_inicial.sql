-- Aulas de Crochê: tabelas iniciais.
-- As aulas e os vídeos ficam no código (src/content/aulas.ts). Aqui fica só o que é de cada aluna.

-- ── Better Auth (nomes de colunas exigidos pela biblioteca) ──
CREATE TABLE "user" (
  "id" text PRIMARY KEY,
  "name" text NOT NULL,
  "email" text NOT NULL UNIQUE,
  "emailVerified" boolean NOT NULL DEFAULT false,
  "image" text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now(),
  "role" text,
  "banned" boolean DEFAULT false,
  "banReason" text,
  "banExpires" timestamptz
);

CREATE TABLE "session" (
  "id" text PRIMARY KEY,
  "expiresAt" timestamptz NOT NULL,
  "token" text NOT NULL UNIQUE,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now(),
  "ipAddress" text,
  "userAgent" text,
  "userId" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "impersonatedBy" text
);
CREATE INDEX "session_userId_idx" ON "session"("userId");

CREATE TABLE "account" (
  "id" text PRIMARY KEY,
  "accountId" text NOT NULL,
  "providerId" text NOT NULL,
  "userId" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "accessToken" text,
  "refreshToken" text,
  "idToken" text,
  "accessTokenExpiresAt" timestamptz,
  "refreshTokenExpiresAt" timestamptz,
  "scope" text,
  "password" text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "account_userId_idx" ON "account"("userId");

CREATE TABLE "verification" (
  "id" text PRIMARY KEY,
  "identifier" text NOT NULL,
  "value" text NOT NULL,
  "expiresAt" timestamptz NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "verification_identifier_idx" ON "verification"("identifier");

CREATE TABLE "rateLimit" (
  "id" text PRIMARY KEY,
  "key" text NOT NULL UNIQUE,
  "count" integer NOT NULL,
  "lastRequest" bigint NOT NULL
);

-- ── App ──
-- Uma linha por pedido da Kiwify (order_id único: webhook repetido não duplica nada)
CREATE TABLE "compra" (
  "id" bigserial PRIMARY KEY,
  "orderId" text NOT NULL UNIQUE,
  "email" text NOT NULL,
  "productId" text,
  "productName" text,
  "status" text NOT NULL CHECK ("status" IN ('APROVADA','REEMBOLSADA','CHARGEBACK')),
  "payload" jsonb NOT NULL,
  "userId" text REFERENCES "user"("id") ON DELETE SET NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "compra_email_idx" ON "compra"("email");

-- Uma linha por aluna e aula: se já aprendeu e qual opção de vídeo escolheu
CREATE TABLE "progresso" (
  "userId" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "aulaId" text NOT NULL,
  "feita" boolean NOT NULL DEFAULT false,
  "opcao" integer,
  "updatedAt" timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY ("userId", "aulaId")
);

-- Etiqueta que uma aluna deu a um vídeo (uma linha por etiqueta marcada)
CREATE TABLE "voto" (
  "userId" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "videoId" text NOT NULL,
  "etiqueta" text NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY ("userId", "videoId", "etiqueta")
);
CREATE INDEX "voto_videoId_idx" ON "voto"("videoId");

-- Última aula aberta e estilo de vídeo preferido ({"Mais direto": 3, ...})
CREATE TABLE "preferencia" (
  "userId" text PRIMARY KEY REFERENCES "user"("id") ON DELETE CASCADE,
  "ultimaAula" text,
  "estilos" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
