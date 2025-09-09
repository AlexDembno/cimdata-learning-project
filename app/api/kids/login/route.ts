import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { SignJWT } from 'jose';

const schema = z.object({
	childId: z.string().cuid(),
	pin: z.string().min(4).max(6),
});

const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'dev-secret');

export async function POST(req: Request) {
	const json = await req.json();
	const { childId, pin } = schema.parse(json);

	const child = await prisma.child.findUnique({ where: { id: childId } });
	if (!child)
		return NextResponse.json({ error: 'Child not found' }, { status: 404 });

	if (child.pinHash) {
		const ok = await bcrypt.compare(pin, child.pinHash);
		if (!ok) return NextResponse.json({ error: 'Wrong PIN' }, { status: 401 });
	}

	const token = await new SignJWT({ scope: 'child', childId })
		.setProtectedHeader({ alg: 'HS256' })
		.setExpirationTime('30d')
		.sign(secret);

	const res = NextResponse.json({
		ok: true,
		child: { id: child.id, name: child.name },
	});
	res.cookies.set('kid_token', token, {
		httpOnly: true,
		sameSite: 'lax',
		path: '/',
		maxAge: 60 * 60 * 24 * 30,
	});

	return res;
}
