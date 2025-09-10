import { kidsLogoutAction } from '@/app/serverActions/kidsLogout';
import { redirect } from 'next/navigation';

export default function KidsLogoutButton() {
	async function action() {
		'use server';
		await kidsLogoutAction();
		redirect('/kids/login');
	}

	return (
		<form action={action}>
			<button type="submit">Logout</button>
		</form>
	);
}
