import { signOut } from '@/auth';

export default function LogOut() {
	return (
		<form
			action={async () => {
				'use server';
				await signOut();
			}}
		>
			<button type="submit">Abmelden</button>
		</form>
	);
}
