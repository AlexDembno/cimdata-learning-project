import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';
import { Period } from '@/lib/generated/prisma';
import { auth } from '@/auth';

const habitSchema = z.object({
	title: z.string().min(1),
	slug: z.string().min(1),
	period: z.nativeEnum(Period), // 'DAILY' | 'WEEKLY'
	points: z.number().int().min(1).default(1),
	maxPerDay: z.number().int().min(1).default(1),
	icon: z.string().optional(),
});

export async function GET() {
	const session = await auth();
	const userId = session?.user?.id as string | undefined;
	if (!userId)
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

	const habits = await prisma.habit.findMany({ where: { userId } });
	return NextResponse.json(habits);
}

export async function POST(req: Request) {
	const session = await auth();
	const userId = session?.user?.id as string | undefined;
	if (!userId)
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

	const json = await req.json();
	const data = habitSchema.parse(json);

	const habit = await prisma.habit.create({
		data: {
			userId,
			title: data.title,
			slug: data.slug,
			period: data.period,
			points: data.points,
			maxPerDay: data.maxPerDay,
			icon: data.icon ?? null,
		},
	});

	return NextResponse.json(habit, { status: 201 });
}
