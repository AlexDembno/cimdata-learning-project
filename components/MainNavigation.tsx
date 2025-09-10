'use client';
import { useToggle } from '@/hooks/useToggle';
import { AnimatePresence, motion, stagger } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import LogIn from './Auth/LogIn';
import KidsLogIn from './Auth/KidsLogIn';
import LogOut from './Auth/LogOut';

/* 
Barrierefreies Menü:
https://inclusive-components.design/menus-menu-buttons/
*/
type LinkTarget = {
	text: string;
	url: `/${string}`; // String, der mit / beginnt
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
				<LogOut />
			) : (
				linkTargets.map(({ text, url }) => (
					<Link
						key={url}
						href={url}
						className={`main-navigation__button ${
							pathname === url ? 'main-navigation__button--active' : ''
						}`}
					>
						{text}
					</Link>
				))
			)}
		</nav>
	);
}
