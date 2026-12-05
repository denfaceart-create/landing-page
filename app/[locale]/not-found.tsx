"use client"

import { AlertCircle, ArrowLeft, Home } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function NotFoundPage() {
	const t = useTranslations("NotFoundPage")
	const navigation = useRouter()
	return (
		<PageLayout className="flex flex-col">
			<section className="bg-background mt-24 mb-12 flex flex-1 items-center justify-center">
				<Card className="border-primary/20 bg-card w-full max-w-2xl p-8 text-center shadow-lg md:p-12">
					<div className="mb-6 flex justify-center">
						<div className="relative">
							<AlertCircle
								className="text-primary h-24 w-24"
								strokeWidth={1.5}
							/>
							<div className="bg-primary absolute top-0 right-0 h-6 w-6 animate-ping rounded-full opacity-75" />
						</div>
					</div>

					<h1 className="text-primary mb-4 text-6xl font-bold md:text-7xl">
						404
					</h1>

					<h2 className="text-foreground mb-4 text-3xl font-bold text-balance md:text-4xl">
						{t("title")}
					</h2>

					<p className="text-foreground/70 mb-8 text-lg leading-relaxed text-pretty md:text-xl">
						{t("description")}
					</p>

					<div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
						<Button
							asChild
							size="lg"
							className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
						>
							<Link href="/">
								<Home className="mr-2 h-5 w-5" />
								{t("goHome")}
							</Link>
						</Button>
						<Button
							size="lg"
							variant="outline"
							className="border-primary/30 text-foreground hover:bg-primary/5 hover:text-foreground cursor-pointer bg-transparent transition-colors"
							onClick={() => navigation.back()}
						>
							<ArrowLeft className="mr-2 h-5 w-5" />
							{t("goBack")}
						</Button>
					</div>

					<div className="border-primary/10 mt-12 border-t pt-8">
						<p className="text-foreground/50 text-sm">{t("errorCode")}</p>
					</div>
				</Card>
			</section>
		</PageLayout>
	)
}
