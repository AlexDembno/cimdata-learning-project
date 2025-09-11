import Link from 'next/link';

export default function HomePage() {
	return (
		<main className="login-main-container" style={{ maxWidth: 760 }}>
			<h1 className="title-chip title-chip--primary title-chip--center title-chip--xl">
				Familien-Habits
			</h1>

			<p
				style={{
					opacity: 0.95,
					margin: '0.75rem auto 0',
					maxWidth: 760,
					textAlign: 'center',
				}}
			>
				Baue mit deinen Kindern spielerisch Routinen auf. Tägliche und
				wöchentliche Aufgaben abhaken, Punkte sammeln und Fortschritte sehen –
				alles in einer kinderfreundlichen Oberfläche.
			</p>

			<ul style={{ margin: '1rem auto 1.5rem', maxWidth: 760, opacity: 0.95 }}>
				<li>Tägliche & wöchentliche Gewohnheiten (DAILY/WEEKLY)</li>
				<li>
					Punkte für erledigte Aufgaben – Motivation durch kleine Belohnungen
				</li>
				<li>Klare Ansicht für Kinder: „offen” vs. „erledigt”</li>
				<li>Einfache Verwaltung für Eltern: Kinder & Habits anlegen</li>
			</ul>

			<div
				style={{
					display: 'flex',
					gap: '0.75rem',
					justifyContent: 'center',
					flexWrap: 'wrap',
				}}
			>
				<Link href="/parent" className="btn btn--primary btn--lg">
					Zum Elternbereich
				</Link>
				<Link href="/kids" className="btn btn--primary btn--lg">
					Zur Kinderansicht
				</Link>
			</div>

			<p
				style={{
					marginTop: '1rem',
					textAlign: 'center',
					opacity: 0.7,
					fontSize: '.9rem',
				}}
			>
				Tipp: Wenn du noch kein Konto hast, registriere dich im Elternbereich.
			</p>
		</main>
	);
}
