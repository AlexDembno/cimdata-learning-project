import { Period } from '@/lib/generated/prisma';

export type UserAPI = {
	id: string;
	email: string;
	name?: string | null;
	createdAt: Date;
};

export type ChildAPI = {
	id: string;
	userId: string;
	name: string;
	avatar?: string | null;
	points: number;
	createdAt: Date;
};

export type HabitAPI = {
	id: string;
	userId: string;
	title: string;
	slug: string;
	period: Period; // 'DAILY' | 'WEEKLY'
	points: number;
	maxPerDay: number;
	icon?: string | null;
	createdAt: Date;
	updatedAt: Date;
};

export type HabitAssignmentAPI = {
	id: string;
	childId: string;
	habitId: string;
	active: boolean;
	createdAt: Date;
	updatedAt: Date;
};

export type HabitLogAPI = {
	id: string;
	childId: string;
	habitId: string;
	performedAt: Date;
	value: number;
	createdAt: Date;
};
