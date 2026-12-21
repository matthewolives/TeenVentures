import { NextResponse, type NextRequest } from "next/server";

// Gli URL italiani non hanno prefisso (/manifesto); internamente vengono serviti da app/[lang] con lang = "it".
// Gli URL inglesi hanno il prefisso /en e passano così come sono.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return;

  const url = request.nextUrl.clone();

  // /it/... esiste solo internamente: chi ci arriva viene mandato all'indirizzo senza prefisso.
  if (pathname === "/it" || pathname.startsWith("/it/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  url.pathname = pathname === "/" ? "/it" : `/it${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Escludi i file interni di Next e tutti i file statici (qualunque percorso con un punto: immagini, video, sitemap.xml...).
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
