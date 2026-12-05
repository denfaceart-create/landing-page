import { siteUrl } from "@/config"
import { routing } from "@/i18n/routing"

type Locale = (typeof routing.locales)[number]
type LocalizedRoute = keyof typeof routing.pathnames

const localeTags: Record<Locale, string> = {
	de: "de-CH",
	en: "en-CH",
}

export function getLocalizedUrl(route: LocalizedRoute, locale: Locale) {
	const routePath = routing.pathnames[route]
	const localizedPath =
		typeof routePath === "string"
			? routePath
			: routePath[locale as keyof typeof routePath] || route
	const localePrefix = locale === routing.defaultLocale ? "" : `/${locale}`
	const pathname = `${localePrefix}${localizedPath}`.replace(/\/+$/, "") || "/"

	return new URL(pathname, siteUrl).toString()
}

export function getLocalizedMetadataAlternates(
	route: LocalizedRoute,
	locale: Locale,
) {
	return {
		canonical: getLocalizedUrl(route, locale),
		languages: getLocalizedLanguageAlternates(route),
	}
}

export function getLocalizedLanguageAlternates(route: LocalizedRoute) {
	const languages: Record<string, string> = {
		"x-default": getLocalizedUrl(route, routing.defaultLocale),
	}

	for (const supportedLocale of routing.locales) {
		languages[localeTags[supportedLocale]] = getLocalizedUrl(
			route,
			supportedLocale,
		)
	}

	return languages
}
