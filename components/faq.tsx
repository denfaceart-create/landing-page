"use client"

import { ChevronDown } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { useFadeInElementObserver } from "@/hooks/useFadeInElementObserver"
import type messages from "@/i18n/translations/de.d.json"
import { cn } from "@/lib/utils"

interface FAQItemProps {
	question: string
	answer: string
	index: number
}

function FAQItem({ question, answer, index }: FAQItemProps) {
	const buttonId = `faq-button-${index}`
	const panelId = `faq-panel-${index}`
	const [isOpen, setIsOpen] = useState(false)
	const toggleOpen = () => setIsOpen((o) => !o)
	return (
		<div
			className={cn(
				"border-border/50 bg-card/50 rounded-2xl border transition-all duration-700",
				isOpen && "border-primary/30 bg-primary/3",
			)}
		>
			<button
				type="button"
				id={buttonId}
				aria-expanded={isOpen}
				aria-controls={panelId}
				onClick={toggleOpen}
				className="focus-visible:ring-ring flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
			>
				<span className="text-foreground font-medium">{question}</span>
				<ChevronDown
					className={cn(
						"text-muted-foreground h-5 w-5 shrink-0 transition-transform duration-300",
						isOpen && "text-primary rotate-180",
					)}
					aria-hidden="true"
				/>
			</button>

			<section id={panelId} aria-labelledby={buttonId} hidden={!isOpen}>
				<div
					className={cn(
						"overflow-hidden px-6 transition-all duration-300",
						isOpen ? "max-h-96 pb-5" : "max-h-0 pb-0",
					)}
				>
					<p className="text-muted-foreground leading-relaxed">{answer}</p>
				</div>
			</section>
		</div>
	)
}

export function FAQ() {
	const t = useTranslations("FaqPage")
	const contentRef = useFadeInElementObserver()

	const questions = t.raw(
		"questions",
	) as (typeof messages)["FaqPage"]["questions"]

	return (
		<section
			id="faq"
			tabIndex={-1}
			ref={contentRef}
			className="bg-muted/30 py-6 sm:py-10 md:py-16 lg:py-24 xl:py-32"
		>
			<div className="container mx-auto px-4">
				<div className="mx-auto mb-16 max-w-3xl text-center">
					<div className="fade-in-element border-primary/30 bg-primary/8 mb-4 inline-flex translate-y-4 items-center gap-2 rounded-full border px-4 py-1.5 opacity-0 transition-all duration-700">
						<span className="text-primary text-sm font-medium">
							{t("badge")}
						</span>
					</div>
					<h2 className="fade-in-element font-display translate-y-4 text-4xl font-bold tracking-tight text-balance opacity-0 transition-all delay-100 duration-700 md:text-5xl lg:text-6xl">
						{t("title")}
					</h2>
					<p className="fade-in-element text-muted-foreground mt-4 translate-y-4 text-lg text-balance opacity-0 transition-all delay-200 duration-700">
						{t("subtitle")}
					</p>
				</div>

				<div className="mx-auto max-w-3xl space-y-3">
					{questions.map((item, index) => (
						<div
							key={index}
							className={cn("fade-in-element translate-y-4 opacity-0")}
						>
							<FAQItem
								key={index}
								index={index}
								question={item.question}
								answer={item.answer}
							/>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
