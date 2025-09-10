import { auth } from '@/auth';
import LogIn from './Auth/LogIn';
import LogOut from './Auth/LogOut';
import User from './Auth/User';

export default async function Footer() {
	// const session = await auth();

	// console.log(session);

	return (
		<footer className="site-footer">
			<small>&copy; {new Date().getFullYear()}</small>
			{/* {session ? <LogOut /> : <LogIn />}
			{session && <User {...session.user} />} */}
		</footer>
	);
}
