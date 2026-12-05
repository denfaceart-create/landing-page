"use client"

import { ArrowRight } from "lucide-react"
import type { Transition } from "motion/react"
import { motion } from "motion/react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import type messages from "@/i18n/translations/de.json"
import { scrollToSection } from "@/lib/utils"

const easeOut: Transition = { duration: 0.7, ease: "easeOut" }

const fadeUp = (delay: number) => ({
	initial: { opacity: 0, y: 32 },
	animate: { opacity: 1, y: 0 },
	transition: { ...easeOut, delay } as Transition,
})

export function Hero() {
	const t = useTranslations("HomePage.hero")

	const badges = t.raw(
		"badges",
	) as (typeof messages)["HomePage"]["hero"]["badges"]

	return (
		<section
			id="hero"
			className="bg-muted/30 relative flex min-h-screen items-center overflow-hidden pt-20"
		>
			<div
				className="animate-blob-morph-once bg-primary/15 pointer-events-none absolute top-48 right-48 h-37.5 w-37.5 scale-400 rounded-full blur-md"
				aria-hidden="true"
			/>
			<div
				className="animate-blob-morph-once bg-secondary/10 pointer-events-none absolute bottom-60 left-48 h-25 w-25 scale-400 rounded-full blur-md"
				style={{ animationDelay: "4s" }}
				aria-hidden="true"
			/>

			<div className="relative z-10 container mx-auto px-4 py-16 min-[375px]:px-6 md:py-24 lg:py-32">
				<div className="grid items-center gap-8 min-[375px]:gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
					<div className="order-2 flex flex-col items-start gap-6 lg:order-1">
						<div className="flex flex-wrap gap-2.5">
							{badges.map((badge, i) => (
								<motion.div key={badge} {...fadeUp(i * 0.06)}>
									<span
										className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium backdrop-blur-sm ${
											i === 0
												? "border-primary/30 bg-primary/10 text-primary shadow-primary/5 shadow-sm"
												: "border-secondary/30 bg-secondary/10 text-secondary shadow-secondary/5 shadow-sm"
										}`}
									>
										<span
											className={`h-1.5 w-1.5 rounded-full ${
												i === 0 ? "bg-primary" : "bg-secondary"
											}`}
											aria-hidden="true"
										/>
										{badge}
									</span>
								</motion.div>
							))}
						</div>

						<motion.h1
							{...fadeUp(0.1)}
							className="font-display text-4xl leading-[1.1] font-bold tracking-tight text-balance min-[375px]:text-5xl md:text-6xl lg:text-7xl"
						>
							<span className="from-primary via-primary to-secondary relative bg-linear-to-br bg-clip-text text-transparent">
								{t("heroTitle1")}
								<svg
									className="text-primary/30 absolute -bottom-1 left-0 h-3 w-full"
									viewBox="0 0 200 12"
									fill="none"
									preserveAspectRatio="none"
								>
									<title>Underline</title>
									<path
										d="M2 10C50 4 150 4 198 10"
										stroke="currentColor"
										strokeWidth="3"
										strokeLinecap="round"
									/>
								</svg>
							</span>
							<br />
							<span className="text-foreground relative top-4">
								{t("heroTitle2")}
							</span>
						</motion.h1>

						<motion.p
							{...fadeUp(0.2)}
							className="text-muted-foreground max-w-lg text-lg leading-relaxed text-balance md:text-xl"
						>
							{t("heroSubtitle")}
						</motion.p>

						<motion.div
							{...fadeUp(0.3)}
							className="flex flex-col gap-3 sm:flex-row sm:items-center"
						>
							<Button
								size="lg"
								className="group bg-primary text-primary-foreground shadow-primary/25 hover:bg-primary/90 hover:shadow-primary/30 rounded-full px-8 py-6 text-base font-semibold shadow-lg transition-all hover:shadow-xl"
								onClick={() => scrollToSection("contact", 80)}
								aria-label={t("ctaBookAriaLabel")}
							>
								{t("ctaBook")}
								<ArrowRight
									className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
									aria-hidden="true"
								/>
							</Button>
							<Button
								size="lg"
								variant="ghost"
								className="group border-border hover:border-primary/30 hover:bg-primary/5 hover:text-primary rounded-full border px-8 py-6 text-base font-semibold transition-all"
								onClick={() => scrollToSection("gallery", 80)}
								aria-label={t("ctaMyWorkAriaLabel")}
							>
								{t("ctaMyWork")}
								<ArrowRight
									className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
									aria-hidden="true"
								/>
							</Button>
						</motion.div>
					</div>

					<motion.div
						className="order-1 flex justify-center lg:order-2"
						initial={{ opacity: 0, scale: 0.92 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{
							duration: 0.9,
							delay: 0.15,
							ease: "easeOut",
						}}
					>
						<div className="relative">
							<div
								className="animate-blob-morph from-primary/20 via-secondary/15 to-accent/20 pointer-events-none absolute -inset-6 bg-linear-to-br blur-sm"
								style={{ animationDelay: "0.5s" }}
								aria-hidden="true"
							/>

							<div className="animate-blob-morph bg-muted relative aspect-square w-full max-w-85 overflow-hidden shadow-2xl sm:max-w-105 lg:max-w-120">
								{/* biome-ignore lint/performance/noImgElement: intentional */}
								<img
									src="/assets/face_art_ow_den_1200x1200.webp"
									alt="Denise Winberger — Face Art Obwalden"
									className="h-full w-full object-cover"
									loading="eager"
								/>
							</div>

							<div
								className="animate-gentle-sway bg-accent/80 absolute -top-4 -right-4 h-14 w-14 rounded-full shadow-lg"
								style={{ animationDelay: "0s" }}
								aria-hidden="true"
							/>
							<div
								className="animate-gentle-sway bg-secondary/60 absolute -bottom-6 -left-6 h-10 w-10 rounded-full shadow-md"
								style={{ animationDelay: "2s" }}
								aria-hidden="true"
							/>
							<div
								className="animate-gentle-sway bg-primary/50 absolute top-1/2 -right-8 h-6 w-6 rounded-full"
								style={{ animationDelay: "1s" }}
								aria-hidden="true"
							/>
						</div>
					</motion.div>
				</div>
			</div>

			<div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
				<div className="border-foreground/20 flex h-10 w-6 items-start justify-center rounded-full border-2 p-2">
					<div className="bg-foreground/40 h-3 w-1.5 rounded-full" />
				</div>
			</div>
		</section>
	)
}
