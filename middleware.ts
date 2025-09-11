import { NextResponse, type NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

const AUTH_SECRET = process.env.AUTH_SECRET;

const PUBLIC_PARENT = new Set([
	'/parent/login',
	'/parent/registration',
	'/parent/reset-password',
]);
const PUBLIC_KIDS = new Set(['/kids/login', '/kids/reset-pin']);

export async function middleware(req: NextRequest) {
	const { pathname, search } = req.nextUrl;

	if (
		pathname.startsWith('/_next') ||
		pathname.startsWith('/static') ||
		pathname.startsWith('/assets') ||
		pathname === '/favicon.ico' ||
		/\.[\w]+$/.test(pathname) ||
		req.method === 'OPTIONS' ||
		req.method === 'HEAD'
	) {
		return NextResponse.next();
	}

	if (pathname.startsWith('/parent')) {
		if (PUBLIC_PARENT.has(pathname)) return NextResponse.next();

		const token = await getToken({ req, secret: AUTH_SECRET });
		if (!token || (token as any).role !== 'parent') {
			const url = req.nextUrl.clone();
			url.pathname = '/parent/login';
			return NextResponse.redirect(url);
		}
	}

	if (pathname.startsWith('/kids')) {
		if (PUBLIC_KIDS.has(pathname)) return NextResponse.next();

		const token = await getToken({ req, secret: AUTH_SECRET });
		if (!token || (token as any).role !== 'child') {
			const url = req.nextUrl.clone();
			url.pathname = '/kids/login';
			return NextResponse.redirect(url);
		}
	}

	return NextResponse.next();
}

export const config = {
	matcher: ['/parent/:path*', '/kids/:path*'],
};
