import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type AuthenticationPageSkeletonProps = {
	mode: "login" | "register";
};

export default function AuthenticationPageSkeleton({ mode }: AuthenticationPageSkeletonProps) {
	const isRegister = mode === "register";

	return (
		<div
			className="flex flex-col gap-6"
			aria-label={isRegister ? "Loading registration page" : "Loading login page"}
			aria-busy="true">
			<Card className="overflow-hidden p-0">
				<CardContent className="grid p-0 md:grid-cols-2">
					<div className="space-y-6 p-6 md:p-8" aria-hidden="true">
						<div className="flex flex-col items-center gap-2">
							<Skeleton className="h-8 w-52 max-w-full" />
							<Skeleton className="h-4 w-64 max-w-full" />
						</div>
						<div className="space-y-5">
							{isRegister && <Skeleton className="h-16 w-full" />}
							<Skeleton className={isRegister ? "h-20 w-full" : "h-16 w-full"} />
							{isRegister && <Skeleton className="h-16 w-full" />}
							<Skeleton className="h-16 w-full" />
							<Skeleton className="h-10 w-full" />
						</div>
						<div className="flex items-center gap-3">
							<Skeleton className="h-px flex-1" />
							<Skeleton className="h-4 w-28" />
							<Skeleton className="h-px flex-1" />
						</div>
						<Skeleton className="mx-auto h-10 w-10" />
						<Skeleton className="mx-auto h-4 w-48 max-w-full" />
					</div>
					<div className="hidden min-h-full bg-muted md:block" aria-hidden="true">
						<Skeleton className="size-full rounded-none" />
					</div>
				</CardContent>
			</Card>
			{isRegister && <Skeleton className="mx-auto h-4 w-80 max-w-full" aria-hidden="true" />}
		</div>
	);
}
