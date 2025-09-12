import { auth } from '@/auth';
import Link from 'next/link';
import React from 'react';

type LinkTarget = {
	text: string;
	url: `/${string}`;
	isPrivate?: boolean;
};

const linkTargets = [
	{ text: 'addKids', url: '/parent/addKids' },
	{ text: 'addTasks', url: '/parent/addTask' },
] satisfies LinkTarget[];

export default async function ParentLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const session = await auth();
	const isLoggedIn = Boolean(session);
	return (
		<div>
			{isLoggedIn && (
				<div
					style={{
						display: 'flex',
						justifyContent: 'center',
						gap: '20px',
						marginBottom: '20px',
						marginTop: '20px',
					}}
				>
					{linkTargets.map(({ text, url }) => (
						<Link className="btn btn--secondary" key={url} href={url}>
							{text}
						</Link>
					))}
				</div>
			)}
			{children}
		</div>
	);
}
