import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "../../services";
import Dashboard from "./dashboard";

export default async function DashboardPage() {
	if (!auth) {
		return (
			<div className="container mx-auto max-w-2xl px-4 py-10">
				<h1 className="text-xl font-semibold">Dashboard indisponível</h1>
				<p className="text-muted-foreground mt-2 text-sm">
					Configure <code>DATABASE_URL</code> e <code>BETTER_AUTH_SECRET</code>{" "}
					em <code>apps/web/.env</code> e aplique o schema com{" "}
					<code>bun run db:push</code> para habilitar autenticação e gestão de
					leads.
				</p>
			</div>
		);
	}

	let session = null;
	try {
		session = await auth.api.getSession({
			headers: await headers(),
		});
	} catch {
		redirect("/login");
	}

	if (!session?.user) {
		redirect("/login");
	}

	return (
		<div>
			<h1>Dashboard</h1>
			<p>Welcome {session.user.name}</p>
			<Dashboard session={session} />
		</div>
	);
}
