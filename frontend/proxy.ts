import { NextResponse, type NextRequest } from 'next/server';

// Corre antes de cada petición que coincida con el matcher.
// Solo mira si existe la cookie "token": la validación real la hace el backend.
export function proxy(request: NextRequest) {
  const token = request.cookies.get('token');
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  // Solo cuida /dashboard y sus subrutas. No incluir /login (si no: ERR_TOO_MANY_REDIRECTS).
  matcher: ['/dashboard/:path*'],
};
