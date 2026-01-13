import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  const token = request.cookies.get('auth_token');
  const isAuthenticated = !!token;

  const isPublicPath = pathname === '/login';
  
  const isProtectedPath = 
    pathname.startsWith('/users') || 
    pathname.startsWith('/orders') ||
    pathname === '/';



  if (isAuthenticated && isPublicPath) {
    return NextResponse.redirect(new URL('/users', request.url));
  }

  if (!isAuthenticated && isProtectedPath) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
   
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};