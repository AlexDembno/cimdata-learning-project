import 'server-only';
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const credentialsSchema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
	secret: process.env.AUTH_SECRET, // ВАЖНО: тот же, что в middleware getToken
	providers: [
		Credentials({
			name: 'Credentials',
			credentials: {
				email: { label: 'Email', type: 'text' },
				password: { label: 'Password', type: 'password' },
			},
			async authorize(credentials) {
				const parsed = credentialsSchema.safeParse(credentials);
				if (!parsed.success) return null;

				const { email, password } = parsed.data;
				const user = await prisma.user.findUnique({ where: { email } });
				if (!user?.passwordHash) return null;

				const ok = await bcrypt.compare(password, user.passwordHash);
				if (!ok) return null;

				return { id: user.id, email: user.email, name: user.name ?? null };
			},
		}),
	],
	session: { strategy: 'jwt' },
	callbacks: {
		async jwt({ token, user }) {
			if (user?.id) token.userId = user.id as string;
			return token;
		},
		async session({ session, token }) {
			if (session.user && token.userId) {
				// @ts-expect-error — расширяем тип user
				session.user.id = token.userId;
			}
			return session;
		},
	},
});
