'use client';

import { useState } from 'react';

export default function Home() {
	const [loading, setLoading] = useState(true);

	return (
		<div className="main-wrapper">
			{loading && <div className="video-skeleton" />}

			<video
				autoPlay
				muted
				loop
				playsInline
				className="main-videoBackground"
				onCanPlay={() => setLoading(false)}
			>
				<source src="/video/kids.mp4" type="video/mp4" />
				Your browser does not support video.
			</video>
		</div>
	);
}
