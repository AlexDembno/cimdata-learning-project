export default function Loading() {
	return (
		<div className="kid-page">
			<h3 className="title-chip title-chip--primary title-chip--center">
				Laden…
			</h3>

			<div className="login-main-container skeleton">
				<div
					className="skeleton-line"
					style={{ width: '50%', height: 22, marginBottom: 16 }}
				/>
				<div
					className="skeleton-line"
					style={{ width: '100%', height: 38, margin: '10px 0' }}
				/>
				<div
					className="skeleton-line"
					style={{ width: '100%', height: 38, margin: '10px 0' }}
				/>
				<div
					className="skeleton-btn"
					style={{ width: '100%', height: 42, marginTop: 12 }}
				/>
			</div>
		</div>
	);
}
