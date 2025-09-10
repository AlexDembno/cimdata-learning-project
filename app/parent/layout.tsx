// app/(dashboard)/layout.tsx
import 'server-only';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function ParentLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const session = await auth();

	return <div>{children}</div>;
}
