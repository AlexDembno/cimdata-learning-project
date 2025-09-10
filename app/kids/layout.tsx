// app/(kids)/layout.tsx
import 'server-only';
import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';
import { redirect } from 'next/navigation';

const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'dev-secret');

export default async function KidsLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	// const token = (await cookies()).get('kid_token')?.value;

	// let ok = false;
	// try {
	// 	if (token) {
	// 		const { payload } = await jwtVerify(token, secret);
	// 		ok = payload.scope === 'child';
	// 	}
	// } catch {
	// 	ok = false;
	// }

	// if (!ok) {
	// 	redirect('/kids/login');
	// }

	return (
		<div className="min-h-screen p-4 bg-yellow-50">
			<main>{children}</main>
		</div>
	);
}
