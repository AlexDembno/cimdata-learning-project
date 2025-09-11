'use client';
import { GiCarambola } from 'react-icons/gi';
import MainNavigation from './MainNavigation';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = {
	isLoggedIn: boolean;
};
export default function Header({ isLoggedIn }: Props) {
	const pathname = usePathname();

	const isHomePage = pathname === '/';

	return (
		<header className="site-header">
			{isHomePage ? (
				<div className="btn btn--primary">
					<LogoContent />
				</div>
			) : (
				<Link className="btn btn--primary" href="/">
					<LogoContent />
				</Link>
			)}

			<MainNavigation isLoggedIn={isLoggedIn} />
		</header>
	);
}

function LogoContent() {
	return (
		<>
			<GiCarambola className="icon" /> Zeitplan
		</>
	);
}
