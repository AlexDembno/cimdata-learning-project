'use client';

import { logoutAction } from '@/app/serverActions/logout';

export default function LogoutButton() {
	return (
		<form action={logoutAction}>
			<button className="btn btn--primary" type="submit">
				Logout
			</button>
		</form>
	);
}
