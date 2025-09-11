import { signIn } from '@/auth';
import Link from 'next/link';

export default async function ParentLoginPage(props: {
	searchParams: Promise<{ next?: string }>;
}) {
	const sp = await props.searchParams;
	const nextRedirect = sp?.next ? decodeURIComponent(sp.next) : '/parent';

	async function action(formData: FormData) {
		'use server';
		const email = String(formData.get('email') ?? '');
		const password = String(formData.get('password') ?? '');
		await signIn('parent-creds', { email, password, redirectTo: nextRedirect });
	}

	return (
		<div className="login-main-container">
			<h1 className="title-chip title-chip--secondary title-chip--center ">
				Parent Login
			</h1>
			<form action={action}>
				<label>
					Email <input name="email" type="email" required />
				</label>
				<label>
					Password <input name="password" type="password" required />
				</label>
				<button type="submit">Einloggen</button>
			</form>
			<p>
				<Link
					className="btn"
					style={{ color: 'tomato' }}
					href="/parent/registration"
				>
					Registrieren
				</Link>
			</p>
		</div>
	);
}
