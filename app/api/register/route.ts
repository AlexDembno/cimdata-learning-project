import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const registerSchema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
	name: z.string().optional(),
});

export async function POST(req: Request) {
	const body = await req.json();
	const parsed = registerSchema.parse(body);

	const { email, password, name } = parsed;

	const existing = await prisma.user.findUnique({ where: { email } });
	if (existing) {
		return NextResponse.json({ error: 'User already exists' }, { status: 400 });
	}

	const passwordHash = await bcrypt.hash(password, 10);

	const user = await prisma.user.create({
		data: {
			email,
			passwordHash,
			name,
		},
	});

	return NextResponse.json({ id: user.id, email: user.email, name: user.name });
}
