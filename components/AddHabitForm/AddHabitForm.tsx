'use client';

import { useRouter } from 'next/navigation';
import { useActionState, useEffect } from 'react';
import {
	createAndAssignHabit,
	type AddHabitState,
} from '@/app/serverActions/addHabitToChild';

const initial: AddHabitState = { success: false };

export function AddHabitForm({ childId }: { childId: string }) {
	const router = useRouter();
	const [state, formAction] = useActionState(createAndAssignHabit, initial);

	useEffect(() => {
		if (state.success) router.refresh();
	}, [state.success, router]);

	return (
		<form
			action={formAction}
			className="login-main-container"
			style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}
		>
			<h3 className="title-chip title-chip--secondary title-chip--center ">
				Add Habit
			</h3>
			<input type="hidden" name="childId" value={childId} />
			<label>
				Title <input name="title" required />
			</label>
			<label>
				Period
				<select name="period" defaultValue="DAILY">
					<option value="DAILY">DAILY</option>
					<option value="WEEKLY">WEEKLY</option>
				</select>
			</label>
			<label>
				Points <input name="points" type="number" min={1} defaultValue={1} />
			</label>
			<label>
				Max per day{' '}
				<input name="maxPerDay" type="number" min={1} defaultValue={1} />
			</label>
			<label>
				Icon (optional) <input name="icon" />
			</label>
			<button type="submit">Add</button>
		</form>
	);
}
