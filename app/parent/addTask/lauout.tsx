import Link from 'next/link';
import type { ReactNode } from 'react';

type Props = {
	children: ReactNode;
};
export default function SingleKidLayout({ children }: Props) {
	return (
		<>
			<Link href="/parent/addTask">Alle Kinder</Link>
			{children}
		</>
	);
}
