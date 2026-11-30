import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Lora, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Toaster } from "@/components/ui/toast";
import GoogleAuthSuccessToast from "@/components/authentication/google-auth-success-toast";
import { Suspense } from "react";

const fontSans = Plus_Jakarta_Sans({
	subsets: ["latin"],
	variable: "--font-sans",
});

const fontSerif = Lora({
	subsets: ["latin"],
	variable: "--font-serif",
});

const fontMono = IBM_Plex_Mono({
	weight: ["400", "500", "600", "700"],
	subsets: ["latin"],
	variable: "--font-mono",
});

export const metadata: Metadata = {
	title: "StudioSpace | Creators Heaven",
	description: "This is the heaven for the creators",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			data-scroll-behavior="smooth"
			className={`${fontSans.variable} ${fontSerif.variable} ${fontMono.variable} h-full antialiased`}>
			<body className="min-h-full flex flex-col">
				<ThemeProvider
					attribute={"class"}
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange>
					<Header />
					<main>{children}</main>
					<Footer />
					<Toaster />
					<Suspense>
						<GoogleAuthSuccessToast />
					</Suspense>
				</ThemeProvider>
			</body>
		</html>
	);
}
