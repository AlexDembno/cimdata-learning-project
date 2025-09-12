import 'server-only';
import NextAuth from 'next-auth';
import type { User as NextAuthUser } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const parentSchema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
});

const childSchema = z.object({
	childId: z.string().cuid(),
	pin: z.string().min(4).max(6),
});

declare module 'next-auth' {
	interface Session {
		user: {
			id: string;
			role: 'parent' | 'child';
			email?: string | null;
			name?: string | null;
		};
	}

	interface User {
		id: string;
		role: 'parent' | 'child';
		email?: string | null;
		name?: string | null;
		emailVerified?: Date | null;
	}
}
declare module 'next-auth/jwt' {
	interface JWT {
		sub?: string;
		role?: 'parent' | 'child';
		email?: string | null;
		name?: string | null;
	}
}

export const { handlers, auth, signIn, signOut } = NextAuth({
	secret: process.env.AUTH_SECRET,

	session: { strategy: 'jwt' },

	providers: [
		Credentials({
			id: 'parent-creds',
			name: 'Parent',
			credentials: {
				email: { label: 'Email', type: 'text' },
				password: { label: 'Password', type: 'password' },
			},
			async authorize(raw): Promise<NextAuthUser | null> {
				const parsed = parentSchema.safeParse(raw);
				if (!parsed.success) return null;

				const { email, password } = parsed.data;
				const user = await prisma.user.findUnique({ where: { email } });
				if (!user?.passwordHash) return null;

				const ok = await bcrypt.compare(password, user.passwordHash);
				if (!ok) return null;

				return {
					id: user.id,
					role: 'parent' as const,
					email: user.email,
					name: user.name ?? null,
					emailVerified: null,
				};
			},
		}),

		Credentials({
			id: 'child-pin',
			name: 'Child',
			credentials: {
				childId: { label: 'Child ID', type: 'text' },
				pin: { label: 'PIN', type: 'password' },
			},
			async authorize(raw): Promise<NextAuthUser | null> {
				const parsed = childSchema.safeParse(raw);
				if (!parsed.success) return null;

				const { childId, pin } = parsed.data;
				const child = await prisma.child.findUnique({ where: { id: childId } });
				if (!child?.pinHash) return null;

				const ok = await bcrypt.compare(pin, child.pinHash);
				if (!ok) return null;

				return {
					id: child.id,
					role: 'child' as const,
					email: null,
					name: child.name ?? null,
					emailVerified: null,
				};
			},
		}),
	],

	callbacks: {
		async jwt({ token, user }) {
			if (user) {
				token.sub = user.id;
				token.role = user.role;
				token.email = user.email ?? null;
				token.name = user.name ?? null;
			}
			return token;
		},
		async session({ session, token }) {
			session.user = {
				id: String(token.sub),
				role: (token.role ?? 'parent') as 'parent' | 'child',
				email: token.email ?? null,
				name: token.name ?? null,
			};
			return session;
		},
	},
});
