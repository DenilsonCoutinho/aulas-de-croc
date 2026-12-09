import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

// Checagem rápida (otimista): só confere se o cookie de sessão existe.
// A checagem completa, no banco, é feita por getUsuario() em cada página logada.
const PUBLICAS = ["/entrar", "/esqueci-senha", "/vendas", "/criar-senha"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (PUBLICAS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return NextResponse.next();
  }
  if (!getSessionCookie(request)) {
    return NextResponse.redirect(new URL("/entrar", request.url));
  }
  return NextResponse.next();
}

export const config = {
  // Tudo, menos API, arquivos do Next e arquivos estáticos (imagens, áudios, manifest).
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|webp|mp3|json|txt|js|webmanifest|ico|html)$).*)"],
};
