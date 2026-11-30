import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function proxy(request: NextRequest) {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	const { pathname, origin } = request.nextUrl;

	if (session && (pathname === "/login" || pathname === "/register")) {
		return NextResponse.redirect(new URL("/", origin));
	}

	if (!session && pathname !== "/login" && pathname !== "/register") {
		return NextResponse.redirect(new URL(`/login?redirectFrom=${pathname.slice(1)}`, origin));
	}

	return NextResponse.next();
}

export const config = {
	matcher: [
		"/login",
		"/register",
		"/add-studio",
		"/my-listings",
		"/my-bookings",
		"/studios/edit/:id",
	],
};
