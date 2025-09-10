// components/Auth/LogOut.tsx
'use client';

import { logoutAction } from '@/app/serverActions/logout';

export default function LogOut() {
	return (
		<form action={logoutAction}>
			<button type="submit">Logout</button>
		</form>
	);
}
