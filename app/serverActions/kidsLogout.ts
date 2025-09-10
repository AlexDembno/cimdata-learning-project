'use server';

import { cookies } from 'next/headers';

export async function kidsLogoutAction() {
	(await cookies()).set('kid_token', '', {
		httpOnly: true,
		sameSite: 'lax',
		path: '/',
		maxAge: 0,
		secure: process.env.NODE_ENV === 'production',
	});
}
