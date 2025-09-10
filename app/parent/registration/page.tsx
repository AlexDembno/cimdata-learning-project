import { registerAction } from '@/app/serverActions/register';

export default function RegistrationPage() {
	return (
		<main>
			<h1>Registrierung</h1>
			<form action={registerAction}>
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
		</main>
	);
}
