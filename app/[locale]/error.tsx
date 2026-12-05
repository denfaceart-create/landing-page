"use client"

import { AlertTriangle, Home, RefreshCw } from "lucide-react"
import { useTranslations } from "next-intl"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Link } from "@/i18n/navigation"

type Props = {
	error: Error & { digest?: string }
	reset(): void
}

export default function ErrorPage({ error, reset }: Props) {
	const t = useTranslations("ErrorPage")

	useEffect(() => {
		console.error(error)
	}, [error])

	return (
		<section className="bg-background flex min-h-screen items-center justify-center p-4">
			<Card className="border-primary/20 bg-card w-full max-w-2xl p-8 text-center shadow-lg md:p-12">
				<div className="mb-6 flex justify-center">
					<div className="relative">
						<AlertTriangle
							className="text-primary h-24 w-24"
							strokeWidth={1.5}
						/>
						<div className="bg-primary absolute top-0 right-0 h-6 w-6 animate-pulse rounded-full" />
					</div>
				</div>

				<h1 className="text-foreground mb-4 text-4xl font-bold text-balance md:text-5xl">
					{t("title")}
				</h1>

				<p className="text-foreground/70 mb-8 text-lg leading-relaxed text-pretty md:text-xl">
					{t("description")}
				</p>

				<div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
					<Button
						onClick={() => reset()}
						size="lg"
						className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
					>
						<RefreshCw className="mr-2 h-5 w-5" />
						{t("retry")}
					</Button>
					<Button
						asChild
						size="lg"
						variant="outline"
						className="border-primary/30 text-foreground hover:bg-primary/10 bg-transparent transition-colors"
					>
						<Link href="/">
							<Home className="mr-2 h-5 w-5" />
							{t("goHome")}
						</Link>
					</Button>
				</div>

				{error.digest && (
					<div className="border-primary/10 mt-12 border-t pt-8">
						<p className="text-foreground/50 text-sm">
							{t("errorId", { errorId: error.digest })}
						</p>
					</div>
				)}
			</Card>
		</section>
	)
}
