'use server';

import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const registerSchema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
	name: z.string().optional(),
});

export async function registerAction(formData: FormData) {
	const parsed = registerSchema.parse({
		email: String(formData.get('email') ?? ''),
		password: String(formData.get('password') ?? ''),
		name: String(formData.get('name') ?? ''),
	});

	try {
		const existing = await prisma.user.findUnique({
			where: { email: parsed.email },
		});
		if (existing) throw new Error('User already exists');

		const passwordHash = await bcrypt.hash(parsed.password, 10);

		await prisma.user.create({
			data: {
				email: parsed.email,
				passwordHash,
				name: parsed.name,
			},
		});
		return { ok: true };
	} catch (error) {
		console.error('Registration error:', error);
		return { ok: false, error: 'Fehler bei der Registrierung' };
	}
}
