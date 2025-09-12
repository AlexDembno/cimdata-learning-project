// 'use server';

// import { signIn } from '@/auth';
// import { z } from 'zod';

// export type LoginState = { error: string | null };

// const schema = z.object({
// 	email: z.string().email(),
// 	password: z.string().min(1),
// 	next: z.string().optional(),
// });

// export default async function loginAction(
// 	_prevState: LoginState,
// 	formData: FormData
// ): Promise<LoginState> {
// 	const raw = {
// 		email: String(formData.get('email') ?? ''),
// 		password: String(formData.get('password') ?? ''),
// 		next: formData.get('next') ? String(formData.get('next')) : undefined,
// 	};

// 	const parsed = schema.safeParse(raw);
// 	if (!parsed.success) {
// 		return { error: 'Bitte geben Sie gültige Daten ein.' };
// 	}

// 	try {
// 		const redirectTo =
// 			parsed.data.next && parsed.data.next.startsWith('/parent')
// 				? parsed.data.next
// 				: '/parent';

// 		await signIn('parent-creds', {
// 			email: parsed.data.email,
// 			password: parsed.data.password,
// 			redirectTo,
// 		});

// 		return { error: null };
// 	} catch (error) {
// 		console.error('Login error:', error);
// 		return { error: 'Fehler beim Einloggen' };
// 	}
// }
