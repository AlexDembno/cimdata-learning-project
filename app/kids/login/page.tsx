import { kidsLoginAction } from '@/app/serverActions/kidsLogin';
import { redirect } from 'next/navigation';

export default function KidsLoginPage() {
	// Пример простого UX: после успешного сабмита делаем redirect.
	// Если хочешь показывать ошибки на этой же странице — используй useActionState в клиентском компоненте.
	async function action(formData: FormData) {
		'use server';
		const res = await kidsLoginAction(formData);
		if (res.ok) {
			redirect('/kids');
		} else {
			redirect('/kids/login?error=' + res.error);
		}
	}

	return (
		<main>
			<h1>Kids Login</h1>
			{/* childId можно сделать селектом детей вместо ручного ввода */}
			<form action={action}>
				<label>
					Child ID
					<input name="childId" required />
				</label>
				<label>
					PIN
					<input name="pin" type="password" required />
				</label>
				<button type="submit">Login</button>
			</form>
		</main>
	);
}
