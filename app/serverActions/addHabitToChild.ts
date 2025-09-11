'use server';

import prisma from '@/lib/prisma';
import { auth } from '@/auth';
import { z } from 'zod';

export type AddHabitState = {
	success: boolean;
	error?: string;
	message?: string;
};

const habitSchema = z.object({
	title: z.string().min(1),
	period: z.enum(['DAILY', 'WEEKLY']),
	points: z.coerce.number().int().min(1).max(100).default(1),
	maxPerDay: z.coerce.number().int().min(1).max(50).default(1),
	icon: z.string().optional(),
});

function slugify(s: string) {
	return s
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)+/g, '')
		.slice(0, 48);
}

export async function createAndAssignHabit(
	_prev: AddHabitState,
	formData: FormData
): Promise<AddHabitState> {
	const session = await auth();
	const userId = session?.user?.id;
	if (!userId) return { success: false, error: 'Unauthorized' };

	const childId = String(formData.get('childId') ?? '');
	if (!childId) return { success: false, error: 'Missing childId' };

	const parsed = habitSchema.safeParse({
		title: formData.get('title'),
		period: formData.get('period'),
		points: formData.get('points'),
		maxPerDay: formData.get('maxPerDay'),
		icon: formData.get('icon') || undefined,
	});
	if (!parsed.success) return { success: false, error: 'Invalid input' };

	const { title, period, points, maxPerDay, icon } = parsed.data;
	let slug = slugify(title);

	try {
		await prisma.habit.create({
			data: {
				userId,
				title,
				slug,
				period,
				points,
				maxPerDay,
				icon: icon ?? null,
				children: { connect: { id: childId } },
			},
		});
		return { success: true, message: `«${title}» добавлена ребёнку` };
	} catch (e: any) {
		if (e?.code === 'P2002') {
			slug = (slug + '-' + Math.random().toString(36).slice(2, 6)).slice(0, 60);
			await prisma.habit.create({
				data: {
					userId,
					title,
					slug,
					period,
					points,
					maxPerDay,
					icon: icon ?? null,
					children: { connect: { id: childId } },
				},
			});
			return { success: true, message: `«${title}» добавлена ребёнку` };
		}
		console.error(e);
		return { success: false, error: 'Server error' };
	}
}
