import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';
import { auth } from '@/auth';
import bcrypt from 'bcryptjs';

const childSchema = z.object({
	name: z.string().min(1),
	avatar: z.string().optional(),
	pin: z.string().min(4).max(6).optional(),
});

export async function GET() {
	const session = await auth();
	const userId = session?.user?.id as string | undefined;
	if (!userId)
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

	const children = await prisma.child.findMany({ where: { userId } });
	return NextResponse.json(children);
}

export async function POST(req: Request) {
	console.log('POST /api/children called');

	const session = await auth();
	const userId = session?.user?.id as string | undefined;
	if (!userId)
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

	const json = await req.json();
	const data = childSchema.parse(json);

	const pinHash = data.pin ? await bcrypt.hash(data.pin, 10) : null;

	const child = await prisma.child.create({
		data: {
			userId,
			name: data.name,
			avatar: data.avatar ?? null,
			pinHash,
		},
	});

	return NextResponse.json(child, { status: 201 });
}
