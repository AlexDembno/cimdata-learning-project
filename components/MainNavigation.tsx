'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LogoutButton from '@/components/Auth/LogoutButton';

type LinkTarget = {
	text: string;
	url: `/${string}`;
	isPrivate?: boolean;
};

const linkTargets = [
	{ text: 'Ich bin ein Elternteil', url: '/parent' },
	{ text: 'Ich bin ein Kind', url: '/kids' },
] satisfies LinkTarget[];

type Props = {
	isLoggedIn: boolean;
};
export default function MainNavigation({ isLoggedIn }: Props) {
	const pathname = usePathname();

	return (
		<nav className="main-navigation">
			{isLoggedIn ? (
				<LogoutButton />
			) : (
				linkTargets.map(({ text, url }) => (
					<Link
						key={url}
						href={url}
						className={`btn btn--primary ${
							pathname === url ? 'btn--active' : ''
						}`}
						style={{ marginRight: '10px' }}
					>
						{text}
					</Link>
				))
			)}
		</nav>
	);
}
