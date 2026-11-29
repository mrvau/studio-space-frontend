import AuthenticationPageSkeleton from "@/components/authentication/authentication-page-skeleton";
import AuthenticationForm from "@/components/authentication/authentication-form";
import { Suspense } from "react";

export default function SignupPage() {
	return (
		<Suspense fallback={<AuthenticationPageSkeleton mode="register" />}>
			<AuthenticationForm mode="register" />
		</Suspense>
	);
}
