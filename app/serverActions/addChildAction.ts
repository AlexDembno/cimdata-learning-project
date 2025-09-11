'use server';

import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { auth } from '@/auth';
import { z } from 'zod';

const addKidSchema = z.object({
	name: z.string().min(1),
	avatar: z.string().optional(),
	pin: z.string().min(4).max(6).optional(),
});
export default async function addChildAction(
	formState: unknown,
	formData: FormData
) {
	const session = await auth();
	const userId = session?.user?.id;
	if (!userId) {
		return { success: false, error: 'Unauthorized' };
	}

	const parsed = addKidSchema.safeParse({
		name: String(formData.get('name') ?? ''),
		avatar: String(formData.get('avatar') ?? ''),
		pin: String(formData.get('pin') ?? ''),
	});

	if (!parsed.success) {
		return { success: false, error: 'Invalid input' };
	}

	try {
		const pinHash = parsed.data.pin
			? await bcrypt.hash(parsed.data.pin, 10)
			: null;
		await prisma.child.create({
			data: {
				userId,
				name: parsed.data.name,
				avatar: parsed.data.avatar ?? null,
				pinHash,
			},
		});
		return { success: true, message: 'Kind hinzugefügt' };
	} catch (error) {
		console.error('Registration error:', error);
		return { success: false, error: 'Fehler bei der Registrierung' };
	}
}
