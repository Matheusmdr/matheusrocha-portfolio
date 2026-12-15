import { toNextJsHandler } from "better-auth/next-js";
import { NextResponse } from "next/server";

import { auth } from "../../../../services";

const authHandler = auth ? toNextJsHandler(auth) : null;

function unconfiguredResponse() {
	return NextResponse.json(
		{
			error: "AUTH_NOT_CONFIGURED",
			message:
				"Autenticação indisponível porque DATABASE_URL ou BETTER_AUTH_SECRET não foram configurados.",
		},
		{ status: 503 },
	);
}

export async function GET(request: Request) {
	if (!authHandler) {
		return unconfiguredResponse();
	}
	return authHandler.GET(request);
}

export async function POST(request: Request) {
	if (!authHandler) {
		return unconfiguredResponse();
	}
	return authHandler.POST(request);
}
