import { auth } from '@/auth';
import prisma from '@/lib/prisma';
import Link from 'next/link';

export default async function addTask() {
	const session = await auth();
	const userId = session?.user?.id as string | undefined;
	if (!userId) return <div>Unauthorized</div>;

	const children = await prisma.child.findMany({ where: { userId } });
	return (
		<div
			className="login-main-container"
			style={{ display: 'flex', flexDirection: 'column' }}
		>
			<h3 className="title-chip title-chip--primary title-chip--center">
				Choise child
			</h3>
			{children.map((child) => (
				<Link
					className="btn btn--primary"
					key={child.id}
					href={`/parent/addTask/${child.id}`}
				>
					{child.name}
				</Link>
			))}
		</div>
	);
}
