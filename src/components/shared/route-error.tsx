"use client";

import { Button } from "@/components/ui/button";

export default function RouteError({ reset }: { reset: () => void }) {
	return (
		<section className="container flex min-h-[55vh] flex-col items-center justify-center px-4 py-14 text-center">
			<p className="text-sm font-semibold uppercase tracking-wider text-primary">
				Something went wrong
			</p>
			<h1 className="mt-3 text-3xl font-bold tracking-tight">This page couldn’t load</h1>
			<p className="mt-3 max-w-lg text-muted-foreground">
				Please try again. If the problem continues, come back in a little while.
			</p>
			<Button className="mt-6 cursor-pointer" onClick={reset}>
				Try again
			</Button>
		</section>
	);
}
