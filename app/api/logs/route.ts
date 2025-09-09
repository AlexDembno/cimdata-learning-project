import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';

const logsSchema = z.object({
	childId: z.string().cuid(),
	habitId: z.string().cuid(),
	value: z.number().min(1).max(100),
});

export async function GET() {
	const logs = await prisma.habitLog.findMany();

	return NextResponse.json(logs);
}

export async function POST(req: Request) {
	const body = await req.json();
	const data = logsSchema.parse(body);

	const habit = await prisma.habit.create({
		data,
	});

	return NextResponse.json(habit);
}
