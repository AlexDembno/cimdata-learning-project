'use client';

import addChildAction from '@/app/serverActions/addChildAction';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect } from 'react';

export default function AddKids() {
	const router = useRouter();
	const [state, formAction] = useActionState(addChildAction, {
		success: false,
		error: '',
	});

	console.log('state', state);

	useEffect(() => {
		if (state.success) {
			router.push('/parent/addTask');
		}
	}, [state.success, router]);

	return (
		<div className="login-main-container">
			<form action={formAction}>
				<h3 className="title-chip title-chip--secondary title-chip--center ">
					addKids
				</h3>
				<label>
					Child name <input name="name" type="text" required />
				</label>
				<label>
					PIN <input name="pin" type="password" required />
				</label>
				<button type="submit">Login</button>
			</form>

			{state.error && <p>{state.error}</p>}
			{state.success && <p>{state.message}</p>}
		</div>
	);
}
