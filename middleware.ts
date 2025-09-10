import { NextResponse, type NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { jwtVerify } from 'jose';

const kidSecret = new TextEncoder().encode(
	process.env.JWT_SECRET ?? 'dev-secret'
);
const AUTH_SECRET = process.env.AUTH_SECRET;

const PUBLIC_PARENT = new Set<string>([
	'/parent/login',
	'/parent/registration',
	'/parent/reset-password',
]);
const PUBLIC_KIDS = new Set<string>(['/kids/login', '/kids/reset-pin']);

export async function middleware(req: NextRequest) {
	const { pathname, search } = req.nextUrl;

	if (
		pathname.startsWith('/_next') ||
		pathname.startsWith('/static') ||
		pathname.startsWith('/assets') ||
		pathname === '/favicon.ico' ||
		/\.[\w]+$/.test(pathname)
	) {
		return NextResponse.next();
	}

	if (req.method === 'OPTIONS' || req.method === 'HEAD') {
		return NextResponse.next();
	}

	if (pathname.startsWith('/kids')) {
		if (PUBLIC_KIDS.has(pathname)) {
			return NextResponse.next();
		}

		const token = req.cookies.get('kid_token')?.value;
		if (!token) {
			const url = req.nextUrl.clone();
			url.pathname = '/kids/login';
			url.searchParams.set('next', pathname + search);
			return NextResponse.redirect(url);
		}

		try {
			const { payload } = await jwtVerify(token, kidSecret, {
				clockTolerance: 5,
			});
			if (payload.scope !== 'child') {
				throw new Error('Invalid scope');
			}
		} catch {
			const url = req.nextUrl.clone();
			url.pathname = '/kids/login';
			url.searchParams.set('next', pathname + search);
			return NextResponse.redirect(url);
		}

		return NextResponse.next();
	}

	if (pathname.startsWith('/parent')) {
		if (PUBLIC_PARENT.has(pathname)) {
			return NextResponse.next();
		}

		const token = await getToken({
			req,
			secret: AUTH_SECRET,
		});

		if (!token) {
			const url = req.nextUrl.clone();
			url.pathname = '/parent/login';
			url.searchParams.set('next', pathname + search);
			return NextResponse.redirect(url);
		}

		return NextResponse.next();
	}

	return NextResponse.next();
}

export const config = {
	matcher: ['/kids/:path*', '/parent/:path*'],
};
