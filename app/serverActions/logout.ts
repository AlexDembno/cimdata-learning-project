'use server';
import 'server-only';
import { signOut } from '@/auth';

export async function logoutAction() {
	await signOut({ redirectTo: '/' });
}
