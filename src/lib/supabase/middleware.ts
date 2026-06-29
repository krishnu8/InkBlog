import { NextResponse, type NextRequest } from 'next/server';

// Mock auth: checks for a simple cookie set by the login page
export async function updateSession(request: NextRequest) {
  const isAdminRoute =
    request.nextUrl.pathname.startsWith('/admin') &&
    !request.nextUrl.pathname.startsWith('/admin/login');

  if (isAdminRoute) {
    const authCookie = request.cookies.get('mock_admin_auth');
    if (!authCookie || authCookie.value !== 'true') {
      const url = request.nextUrl.clone();
      url.pathname = '/admin/login';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next({ request });
}
