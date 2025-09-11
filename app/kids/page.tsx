import prisma from '@/lib/prisma';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export default async function KidPage() {
	const session = await auth();

	const childId = session?.user?.id;
	if (!childId) redirect('/kids/login');

	async function addHabitLogAction(formData: FormData) {
		'use server';
		const s = await auth();
		const cid = s?.user?.id;
		if (!cid) redirect('/kids/login');
		const habitId = String(formData.get('habitId') ?? '');
		if (!habitId) return;

		await prisma.habitLog.create({ data: { childId: cid, habitId, value: 1 } });
		revalidatePath('/kids');
	}

	const child = await prisma.child.findUnique({
		where: { id: childId },
		include: { habits: true, logs: true },
	});

	if (!child) return <div>Child not found</div>;

	const habits = child?.habits ?? [];
	const madeLogs = child?.logs ?? [];

	function getDayRange(d = new Date()) {
		const start = new Date(d.getFullYear(), d.getMonth(), d.getDate());
		const end = new Date(start);
		end.setDate(end.getDate() + 1);
		return { start, end };
	}
	function getWeekRange(d = new Date()) {
		const now = new Date(d);
		const weekday = (now.getDay() + 6) % 7;
		const start = new Date(
			now.getFullYear(),
			now.getMonth(),
			now.getDate() - weekday
		);
		const end = new Date(start);
		end.setDate(end.getDate() + 7);
		return { start, end };
	}

	const habitById = new Map(habits.map((h) => [h.id, h]));

	const logsInPeriod = madeLogs.filter((l) => {
		const h = habitById.get(l.habitId);
		if (!h) return false;
		const { start, end } =
			h.period === 'WEEKLY' ? getWeekRange() : getDayRange();
		const t =
			l.performedAt instanceof Date ? l.performedAt : new Date(l.performedAt);
		return t >= start && t < end;
	});

	const loggedHabitIds = new Set(logsInPeriod.map((l) => l.habitId));

	const doneHabits = habits.filter((h) => loggedHabitIds.has(h.id));
	const todoHabits = habits.filter((h) => !loggedHabitIds.has(h.id));

	return (
		<div className="kid-page">
			<h3 className="title-chip title-chip--primary title-chip--center ">
				{child.name}
			</h3>

			<div className="kid-section">
				<h4 style={{ color: 'green' }}>Nicht erfüllt</h4>
				<span className="count">({todoHabits.length})</span>
			</div>
			{todoHabits.length === 0 ? (
				<p>Kein Aufgabe</p>
			) : (
				<div className="habit-list">
					{todoHabits.map((habit) => (
						<div className="habit-card" key={habit.id}>
							<div className="habit-title">
								<span>
									{habit.icon ?? '⭐'} {habit.title}
								</span>
								<div className="badges">
									<span
										className={`badge ${
											habit.period === 'DAILY'
												? 'badge--daily'
												: 'badge--weekly'
										}`}
									>
										{habit.period}
									</span>
								</div>
							</div>

							<div className="habit-meta">
								<span>Points: {habit.points}</span>
								<span>Limit: {habit.maxPerDay}</span>
							</div>

							<div className="habit-actions">
								<form action={addHabitLogAction}>
									<input type="hidden" name="habitId" value={habit.id} />
									<button className="btn" type="submit">
										Hinzufügen
									</button>
								</form>
							</div>
						</div>
					))}
				</div>
			)}

			<div className="kid-section">
				<h4 style={{ color: 'green' }}>Erfüllt</h4>
				<span className="count">({doneHabits.length})</span>
			</div>
			{doneHabits.length === 0 ? (
				<p>Kein Aufgabe erfüllt</p>
			) : (
				<div className="habit-list">
					{doneHabits.map((habit) => (
						<div className="habit-card habit-card--done" key={habit.id}>
							<div className="habit-title">
								<span>
									{habit.icon ?? '✅'} {habit.title}
								</span>
								<div className="badges">
									<span
										className={`badge ${
											habit.period === 'DAILY'
												? 'badge--daily'
												: 'badge--weekly'
										}`}
									>
										{habit.period}
									</span>
								</div>
							</div>

							<div className="habit-meta">
								<span>Points: {habit.points}</span>
								<span>Limit: {habit.maxPerDay}</span>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
