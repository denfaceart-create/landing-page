import type { MetadataRoute } from "next"
import { routing } from "@/i18n/routing"
import { getLocalizedLanguageAlternates, getLocalizedUrl } from "@/lib/seo"

type Locale = (typeof routing.locales)[number]
type Pathnames = keyof typeof routing.pathnames

export default function sitemap(): MetadataRoute.Sitemap {
	const locales = routing.locales as readonly Locale[]
	const pathnames = Object.keys(routing.pathnames) as Pathnames[]

	return pathnames.flatMap((pathname) =>
		locales.map((locale) => ({
			url: getLocalizedUrl(pathname, locale),
			changeFrequency: "monthly" as const,
			priority: pathname === "/" ? 1 : 0.8,
			alternates: {
				languages: getLocalizedLanguageAlternates(pathname),
			},
		})),
	)
}
