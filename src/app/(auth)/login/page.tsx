import AuthenticationPageSkeleton from "@/components/authentication/authentication-page-skeleton";
import AuthenticationForm from "@/components/authentication/authentication-form";
import { Suspense } from "react";

export default function LoginPage() {
	return (
		<Suspense fallback={<AuthenticationPageSkeleton mode="login" />}>
			<AuthenticationForm mode="login" />
		</Suspense>
	);
}
