import { auth, signIn } from '@/auth';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const schema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
});

export default async function LoginPage() {
	const session = await auth();
	if (session?.user?.id) redirect('/parent');

	async function loginAction(formData: FormData) {
		'use server';
		const parsed = schema.safeParse({
			email: String(formData.get('email') ?? ''),
			password: String(formData.get('password') ?? ''),
		});
		if (!parsed.success) redirect('/parent/login?error=validation');

		await signIn('credentials', { ...parsed.data, redirectTo: '/parent' });
	}

	return (
		<main>
			<h1>Parent Login</h1>
			<form action={loginAction}>
				<label>
					<span>Email</span>
					<input
						name="email"
						type="email"
						required
						autoComplete="email"
						placeholder="you@example.com"
					/>
				</label>
				<label>
					<span>Password</span>
					<input
						name="password"
						type="password"
						required
						autoComplete="current-password"
						placeholder="••••••••"
					/>
				</label>
				<button type="submit">Einloggen</button>
			</form>
			<p>
				<Link href="/parent/registration">Registrieren</Link>
			</p>
		</main>
	);
}
