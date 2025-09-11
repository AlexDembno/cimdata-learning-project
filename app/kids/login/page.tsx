// app/kids/login/page.tsx
import { signIn } from '@/auth';

export default async function KidsLoginPage(props: {
	searchParams: Promise<{ next?: string }>;
}) {
	const sp = await props.searchParams;
	const nextRedirect = sp?.next ? decodeURIComponent(sp.next) : '/kids';

	async function action(formData: FormData) {
		'use server';
		const childId = String(formData.get('childId') ?? '');
		const pin = String(formData.get('pin') ?? '');
		await signIn('child-pin', { childId, pin, redirectTo: nextRedirect });
	}

	return (
		<div className="login-main-container">
			<h1 className="title-chip title-chip--secondary title-chip--center ">
				Kids Login
			</h1>
			<form action={action}>
				<label>
					Child ID <input name="childId" required />
				</label>
				<label>
					PIN <input name="pin" type="password" required />
				</label>
				<button type="submit">Login</button>
			</form>
		</div>
	);
}
