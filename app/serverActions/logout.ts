// app/actions/logout.ts
'use server';

import { signOut } from '@/auth';

export async function logoutAction() {
	await signOut({ redirectTo: '/parent/login' });
}
