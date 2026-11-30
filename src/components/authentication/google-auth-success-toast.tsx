"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";

const GoogleAuthSuccessToast = () => {
	const { data, isPending } = authClient.useSession();
	const pathname = usePathname();
	const router = useRouter();
	const searchParams = useSearchParams();
	const hasShownToast = useRef(false);

	useEffect(() => {
		const successParam =
			searchParams.get("registration") === "success"
				? "registration"
				: searchParams.get("login") === "success"
					? "login"
					: null;

		if (hasShownToast.current || !successParam || isPending || !data?.session) {
			return;
		}

		const isRegister = successParam === "registration";

		hasShownToast.current = true;
		toast.add({
			type: "success",
			title: isRegister ? "Registration successfull." : "Login successfull",
			description: isRegister ? "Welcome to StudioSpace." : "Welcome back.",
		});

		const nextSearchParams = new URLSearchParams(searchParams.toString());
		nextSearchParams.delete(successParam);
		const query = nextSearchParams.toString();
		router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
	}, [data?.session, isPending, pathname, router, searchParams]);

	return null;
};

export default GoogleAuthSuccessToast;
