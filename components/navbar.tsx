"use client"
import { Languages, Menu, Moon, Sun, X } from "lucide-react"
import { AnimatePresence, MotionConfig, motion } from "motion/react"
import { useTranslations } from "next-intl"
import { useTheme } from "next-themes"
import { useRef, useState } from "react"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useActiveSection } from "@/hooks/useActiveSection"
import { useLocaleSwitch } from "@/hooks/useLocaleSwitch"
import { Link } from "@/i18n/navigation"
import { routing } from "@/i18n/routing"
import { cn, scrollToSection } from "@/lib/utils"

const NAV_OFFSET = 80

function ThemeToggle() {
	const { theme, setTheme } = useTheme()
	return (
		<button
			type="button"
			aria-label="Toggle dark mode"
			className="text-foreground/70 hover:bg-primary/10 hover:text-primary flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors"
			onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
		>
			<Sun className="h-4 w-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
			<Moon className="absolute h-4 w-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
		</button>
	)
}

export const Navbar = ({ className }: { className?: string }) => {
	const t = useTranslations()

	const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
	const mobileMenuRef = useRef<HTMLDivElement>(null)
	const mobileMenuButtonRef = useRef<HTMLButtonElement>(null)

	const { onSelectChange, isPending, currentLocale } = useLocaleSwitch()

	const navItems = [
		{ label: t("HomePage.gallery.title"), sectionId: "gallery" },
		{ label: t("Navigation.about"), sectionId: "about" },
		{ label: t("Navigation.faq"), sectionId: "faq" },
		{ label: t("HomePage.contactForm.contactTitle"), sectionId: "contact" },
	]

	const sectionIds = ["hero", ...navItems.map((i) => i.sectionId)]
	const activeSection = useActiveSection(sectionIds, NAV_OFFSET)

	const closeMobileMenu = () => {
		if (mobileMenuRef.current?.contains(document.activeElement)) {
			mobileMenuButtonRef.current?.focus({ preventScroll: true })
		}
		setMobileMenuOpen(false)
	}

	const handleNavClick = (sectionId: string, fromMobileMenu = false) => {
		if (fromMobileMenu) {
			document.getElementById(sectionId)?.focus({ preventScroll: true })
		}
		scrollToSection(
			sectionId,
			NAV_OFFSET,
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
				? "instant"
				: "smooth",
		)
		closeMobileMenu()
	}

	return (
		<header>
			<a
				href="#main-content"
				className="focus:bg-primary focus:text-primary-foreground sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:px-4 focus:py-2 focus:font-semibold focus:shadow-lg"
			>
				{t("Navigation.skipToContent")}
			</a>

			<nav
				aria-label={t("Navigation.mainNavigationAriaLabel")}
				className={cn(
					"border-border/50 bg-background/70 fixed inset-x-0 top-0 z-15 mx-auto flex h-14 w-full items-center justify-between border px-4 pt-6 pb-4 shadow-lg backdrop-blur-md md:px-6",
					className,
				)}
			>
				<button
					type="button"
					onClick={() => handleNavClick("hero")}
					className="font-display text-primary text-lg font-bold tracking-tight transition-opacity hover:opacity-80"
				>
					Face Art OW
					<span className="sr-only"> - {t("Navigation.goToTop")}</span>
				</button>

				<ul className="hidden items-center gap-1 md:flex">
					{navItems.map((item) => {
						const isActive = activeSection === item.sectionId
						return (
							<li key={item.sectionId}>
								<button
									type="button"
									onClick={() => handleNavClick(item.sectionId)}
									aria-current={isActive ? "true" : undefined}
									className={cn(
										"relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
										isActive
											? "text-primary"
											: "text-foreground/70 hover:bg-primary/10 hover:text-primary",
									)}
								>
									{item.label}
									{isActive && (
										<MotionConfig reducedMotion="user">
											<motion.span
												layoutId="nav-active-indicator"
												className="bg-primary absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full"
												transition={{
													type: "spring",
													stiffness: 380,
													damping: 30,
												}}
											/>
										</MotionConfig>
									)}
								</button>
							</li>
						)
					})}
					<li>
						<Link
							href="/terms-conditions"
							className="text-foreground/70 hover:bg-primary/10 hover:text-primary rounded-full px-3 py-1.5 text-sm font-medium transition-colors"
						>
							{t("Navigation.termsConditions")}
						</Link>
					</li>
				</ul>

				<div className="flex items-center gap-2">
					<ThemeToggle />

					<DropdownMenu modal={false}>
						<DropdownMenuTrigger asChild>
							<button
								type="button"
								className="text-foreground/70 hover:bg-primary/10 hover:text-primary flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors"
								tabIndex={0}
								aria-label={t("LocaleSwitcher.label")}
							>
								<Languages className="h-4 w-4" aria-hidden="true" />
							</button>
						</DropdownMenuTrigger>
						<DropdownMenuContent>
							<DropdownMenuLabel>{t("LocaleSwitcher.label")}</DropdownMenuLabel>
							<DropdownMenuSeparator />
							{routing.locales.map((locale) => {
								const selected = currentLocale === locale
								return (
									<DropdownMenuItem
										key={locale}
										onClick={() => onSelectChange(locale)}
										className={`my-1.5 h-8 cursor-pointer rounded-full px-3 text-xs font-medium ${
											selected
												? "bg-primary text-primary-foreground"
												: "hover:bg-muted"
										}`}
										disabled={isPending}
									>
										<span className="flex items-center gap-2">
											<span>{t("LocaleSwitcher.flag", { locale })}</span>
											<span>{t("LocaleSwitcher.locale", { locale })}</span>
										</span>
									</DropdownMenuItem>
								)
							})}
						</DropdownMenuContent>
					</DropdownMenu>

					<button
						type="button"
						ref={mobileMenuButtonRef}
						className="text-foreground/70 hover:bg-primary/10 hover:text-primary flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors md:hidden"
						onClick={() =>
							mobileMenuOpen ? closeMobileMenu() : setMobileMenuOpen(true)
						}
						aria-label="Toggle menu"
						aria-expanded={mobileMenuOpen}
					>
						{mobileMenuOpen ? (
							<X className="h-5 w-5" />
						) : (
							<Menu className="h-5 w-5" />
						)}
					</button>
				</div>
			</nav>

			<MotionConfig reducedMotion="user">
				<AnimatePresence>
					{mobileMenuOpen && (
						<motion.div
							ref={mobileMenuRef}
							initial={{ opacity: 0, x: "-100%" }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: "-100%" }}
							transition={{ duration: 0.3 }}
							className="bg-background/95 fixed inset-y-0 left-0 z-20 w-72 shadow-xl backdrop-blur-md motion-reduce:transform-none! md:hidden"
						>
							<div className="flex h-full flex-col p-6 pt-24">
								<nav aria-label={t("Navigation.mobileNavigationAriaLabel")}>
									<ul className="space-y-2">
										{navItems.map((item) => {
											const isActive = activeSection === item.sectionId
											return (
												<li key={item.sectionId}>
													<button
														type="button"
														onClick={() => handleNavClick(item.sectionId, true)}
														aria-current={isActive ? "true" : undefined}
														className={cn(
															"block w-full rounded-xl px-4 py-3 text-left text-lg font-medium transition-colors",
															isActive
																? "bg-primary/10 text-primary"
																: "hover:bg-primary/10 hover:text-primary",
														)}
													>
														{item.label}
													</button>
												</li>
											)
										})}
									</ul>
								</nav>

								<div className="border-border/50 mt-6 border-t pt-6">
									<nav>
										<ul className="space-y-2">
											<li>
												<Link
													href="/terms-conditions"
													className="hover:bg-primary/10 hover:text-primary block rounded-xl px-4 py-3 transition-colors"
													onClick={closeMobileMenu}
												>
													{t("Navigation.termsConditions")}
												</Link>
											</li>
											<li>
												<Link
													href="/accessibility"
													className="hover:bg-primary/10 hover:text-primary block rounded-xl px-4 py-3 transition-colors"
													onClick={closeMobileMenu}
												>
													{t("Navigation.accessibility")}
												</Link>
											</li>
										</ul>
									</nav>
								</div>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</MotionConfig>

			<AnimatePresence>
				{mobileMenuOpen && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.3 }}
						className="fixed inset-0 z-15 bg-black/50 md:hidden"
						onClick={closeMobileMenu}
						aria-hidden="true"
					/>
				)}
			</AnimatePresence>
		</header>
	)
}
