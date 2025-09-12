import prisma from '@/lib/prisma';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { AddHabitForm } from '@/components/AddHabitForm/AddHabitForm';
import Link from 'next/link';
import { revalidatePath } from 'next/cache';

// type Props = {
// 	params: { slug: string };
// };

type Props = {
	params: Promise<{ slug: string }>;
};

export default async function SingleKidPage({ params }: Props) {
	const slug = (await params).slug;
	// const { slug } = params; ohne await ts fehler

	const session = await auth();
	const userId = session?.user?.id;
	if (!userId) redirect('/parent/login');

	async function deleteHabit(formData: FormData) {
		'use server';
		const habitId = String(formData.get('habitId') ?? '');
		if (!habitId) return;
		await prisma.habit.delete({ where: { id: habitId } });
		revalidatePath('/parent/addTask/' + slug);
	}

	const child = await prisma.child.findUnique({
		where: { id: slug },
		include: { habits: true },
	});

	if (!child) return <div>Child not found</div>;

	const habits = child?.habits ?? [];

	return (
		<div className="kid-page">
			<Link className="btn btn--primary" href="/parent/addTask">
				Alle Kinder
			</Link>
			<div className="title-chip title-chip--primary title-chip--center">
				<h4 style={{ color: 'white' }}>{child?.name}</h4>
				<span className="count">({habits.length})</span>
			</div>
			<div className="habit-list">
				{habits.map((habit) => (
					<div className="habit-card" key={habit.id}>
						<div className="habit-title">
							<span>
								{habit.icon ?? '⭐'} {habit.title}
							</span>

							<div className="spacer" />

							<div className="badges">
								<span
									className={`badge ${
										habit.period === 'DAILY' ? 'badge--daily' : 'badge--weekly'
									}`}
								>
									{habit.period}
								</span>
							</div>

							<form
								action={deleteHabit}
								className="habit-actions"
								aria-label="Gewohnheit löschen"
							>
								<input type="hidden" name="habitId" value={habit.id} />
								<button
									className="icon-btn icon-btn--danger"
									type="submit"
									title="Löschen"
								>
									🗑️
								</button>
							</form>
						</div>

						<div className="habit-meta">
							<span>Punkte: {habit.points}</span>
							<span>Limit: {habit.maxPerDay}</span>
						</div>
					</div>
				))}
			</div>

			<hr />

			<AddHabitForm childId={child?.id} />
		</div>
	);
}
