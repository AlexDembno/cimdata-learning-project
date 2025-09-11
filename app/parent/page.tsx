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

export default function ParentPage() {
	return (
		<div>
			{/* <h2>ParentPage</h2>
			<div
				style={{
					display: 'flex',
				}}
			>
				{linkTargets.map(({ text, url }) => (
					<Link className="login-main-container" key={url} href={url}>
						{text}
					</Link>
				))}
			</div> */}
		</div>
	);
}
