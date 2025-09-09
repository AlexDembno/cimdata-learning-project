import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';

const assignmentSchema = z.object({
	childId: z.string().cuid(),
	habitId: z.string().cuid(),
});

export async function GET() {
	const assignments = await prisma.habitAssignment.findMany();

	return NextResponse.json(assignments);
}

export async function POST(req: Request) {
	const body = await req.json();
	const data = assignmentSchema.parse(body);

	const assignment = await prisma.habitAssignment.create({
		data,
	});

	return NextResponse.json(assignment);
}
