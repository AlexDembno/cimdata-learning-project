export default function Loading() {
	return (
		<div className="kid-page">
			<h3 className="title-chip title-chip--primary title-chip--center">
				Laden…
			</h3>

			<main className="kid-page">
				<div
					className="skeleton skeleton-pill"
					style={{ width: 260, height: 40, margin: '0 auto 16px' }}
				/>
				<div
					className="skeleton-line"
					style={{ width: '80%', margin: '8px auto' }}
				/>
				<div
					className="skeleton-line"
					style={{ width: '70%', margin: '8px auto 24px' }}
				/>

				<div
					style={{
						display: 'flex',
						gap: 12,
						justifyContent: 'center',
						flexWrap: 'wrap',
					}}
				>
					<div className="skeleton-btn" style={{ width: 220, height: 44 }} />
					<div className="skeleton-btn" style={{ width: 220, height: 44 }} />
				</div>
			</main>
		</div>
	);
}
