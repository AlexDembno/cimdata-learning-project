import { registerAction } from '@/app/serverActions/register';
import { signIn } from '@/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default function RegistrationPage() {
	async function action(formData: FormData) {
		'use server';
		const res = await registerAction(formData);
		if (!res.ok) {
			redirect('/parent/registration?error=' + res.error);
		}

		await signIn('parent-creds', {
			email: String(formData.get('email')),
			password: String(formData.get('password')),
			redirectTo: '/parent',
		});
	}
	return (
		<div className="login-main-container">
			<h1 className="title-chip title-chip--secondary title-chip--center ">
				Registrierung
			</h1>
			<form action={action}>
				<label>
					<span>Email</span>
					<input name="email" type="email" required />
				</label>
				<label>
					<span>Password</span>
					<input name="password" type="password" required />
				</label>
				<label>
					<span>Name (optional)</span>
					<input name="name" type="text" />
				</label>
				<button type="submit">Registrieren</button>
			</form>
			<p>
				<Link className="btn" style={{ color: 'tomato' }} href="/parent/login">
					Login
				</Link>
			</p>
		</div>
	);
}
