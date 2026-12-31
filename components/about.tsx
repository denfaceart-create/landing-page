"use client"

import { Heart, Shield, Star } from "lucide-react"
import { useTranslations } from "next-intl"
import { useFadeInElementObserver } from "@/hooks/useFadeInElementObserver"
import type messages from "@/i18n/translations/de.d.json"

export function About() {
	const t = useTranslations("AboutPage")
	const contentRef = useFadeInElementObserver()

	const services = t.raw(
		"services.items",
	) as (typeof messages)["AboutPage"]["services"]["items"]

	return (
		<section
			id="about"
			tabIndex={-1}
			ref={contentRef}
			className="bg-background py-6 sm:py-10 md:py-16 lg:py-24 xl:py-32"
		>
			<div className="container mx-auto px-4">
				<div className="mx-auto mb-16 max-w-3xl text-center">
					<h2 className="fade-in-element font-display translate-y-4 text-4xl font-bold tracking-tight text-balance opacity-0 transition-all duration-700 md:text-5xl lg:text-6xl">
						{t("title")}
					</h2>
					<p className="fade-in-element text-muted-foreground mt-4 translate-y-4 text-lg text-balance opacity-0 transition-all delay-100 duration-700 md:text-xl">
						{t("subtitle")}
					</p>
				</div>

				<div className="fade-in-element mx-auto mb-16 max-w-3xl translate-y-4 text-center opacity-0 transition-all delay-200 duration-700">
					<p className="text-muted-foreground text-lg leading-relaxed">
						{t("introduction")}
					</p>
				</div>

				<div className="mx-auto mb-16 grid max-w-5xl gap-8 lg:grid-cols-2">
					<div className="fade-in-element from-primary/8 via-primary/4 translate-y-4 rounded-3xl bg-linear-to-br to-transparent p-8 opacity-0 transition-all delay-300 duration-700">
						<div className="mb-4 flex items-center gap-3">
							<div className="bg-primary/15 flex h-10 w-10 items-center justify-center rounded-2xl">
								<Heart className="text-primary h-5 w-5" aria-hidden="true" />
							</div>
							<h3 className="font-display text-xl font-semibold">
								{t("story.title")}
							</h3>
						</div>
						<p className="text-muted-foreground leading-relaxed">
							{t("story.content")}
						</p>
					</div>

					<div className="fade-in-element from-secondary/8 via-secondary/4 translate-y-4 rounded-3xl bg-linear-to-br to-transparent p-8 opacity-0 transition-all delay-400 duration-700">
						<div className="mb-4 flex items-center gap-3">
							<div className="bg-secondary/15 flex h-10 w-10 items-center justify-center rounded-2xl">
								<Star className="text-secondary h-5 w-5" aria-hidden="true" />
							</div>
							<h3 className="font-display text-xl font-semibold">
								{t("experience.title")}
							</h3>
						</div>
						<p className="text-muted-foreground leading-relaxed">
							{t("experience.content")}
						</p>
					</div>
				</div>

				<div className="fade-in-element mx-auto mb-16 max-w-5xl translate-y-4 opacity-0 transition-all delay-500 duration-700">
					<h3 className="font-display mb-8 text-center text-2xl font-semibold">
						{t("services.title")}
					</h3>
					<ul className="flex list-none flex-wrap justify-center gap-3">
						{services.map((service, index) => (
							<li
								key={index}
								className="border-primary/20 bg-primary/8 text-foreground hover:border-primary/40 hover:bg-primary/15 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors"
							>
								{service}
							</li>
						))}
					</ul>
				</div>

				<div className="fade-in-element from-accent/8 via-accent/4 mx-auto max-w-5xl translate-y-4 rounded-3xl bg-linear-to-br to-transparent p-8 opacity-0 transition-all delay-600 duration-700">
					<div className="mb-4 flex items-center gap-3">
						<div className="bg-accent/15 flex h-10 w-10 items-center justify-center rounded-2xl">
							<Shield className="text-accent h-5 w-5" aria-hidden="true" />
						</div>
						<h3 className="font-display text-xl font-semibold">
							{t("commitment.title")}
						</h3>
					</div>
					<p className="text-muted-foreground leading-relaxed">
						{t("commitment.content")}
					</p>
				</div>
			</div>
		</section>
	)
}
