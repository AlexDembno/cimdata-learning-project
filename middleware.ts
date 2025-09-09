import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { auth } from '@/auth';

const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'dev-secret');

export async function middleware(req: Request) {
	const url = new URL(req.url);

	if (url.pathname.startsWith('/kids')) {
		const token = req.headers.get('cookie')?.match(/kid_token=([^;]+)/)?.[1];
		if (!token) return NextResponse.redirect(new URL('/kids/login', req.url));

		try {
			const { payload } = await jwtVerify(token, secret);
			if (payload.scope !== 'child') throw new Error('bad scope');
			return NextResponse.next();
		} catch {
			return NextResponse.redirect(new URL('/kids/login', req.url));
		}
	}

	if (url.pathname.startsWith('/dashboard')) {
		const session = await auth();
		if (!session?.user?.id) {
			return NextResponse.redirect(new URL('/login', req.url));
		}
	}

	return NextResponse.next();
}

export const config = {
	matcher: ['/kids/:path*', '/dashboard/:path*'],
};
