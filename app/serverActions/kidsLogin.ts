'use server';

import { cookies } from 'next/headers';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { SignJWT } from 'jose';

const schema = z.object({
	childId: z.string().cuid(),
	pin: z.string().min(4).max(6),
});

const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? 'dev-secret');

export async function kidsLoginAction(formData: FormData) {
	const parsed = schema.safeParse({
		childId: String(formData.get('childId') ?? ''),
		pin: String(formData.get('pin') ?? ''),
	});
	if (!parsed.success) {
		return { ok: false, error: 'validation' as const };
	}

	const { childId, pin } = parsed.data;

	const child = await prisma.child.findUnique({ where: { id: childId } });
	if (!child) return { ok: false, error: 'not_found' as const };

	if (child.pinHash) {
		const ok = await bcrypt.compare(pin, child.pinHash);
		if (!ok) return { ok: false, error: 'wrong_pin' as const };
	}

	const token = await new SignJWT({ scope: 'child', childId })
		.setProtectedHeader({ alg: 'HS256' })
		.setExpirationTime('30d')
		.sign(secret);

	(await cookies()).set('kid_token', token, {
		httpOnly: true,
		sameSite: 'lax',
		path: '/',
		maxAge: 60 * 60 * 24 * 30,
		secure: process.env.NODE_ENV === 'production',
	});

	return { ok: true as const };
}
