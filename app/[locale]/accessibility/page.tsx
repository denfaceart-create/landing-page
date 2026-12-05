import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { hasLocale } from "next-intl"
import { getTranslations } from "next-intl/server"
import { BreadcrumbSchema } from "@/components/breadcrumb-schema"
import PageLayout from "@/components/page-layout"

import { routing } from "@/i18n/routing"
import type messages from "@/i18n/translations/de.d.json"
import { getLocalizedMetadataAlternates } from "@/lib/seo"
import { AccessibilityClient } from "./accessibility-client"

export async function generateMetadata(
	props: Omit<PageProps<"/[locale]/accessibility">, "children">,
) {
	const { locale } = await props.params

	// Ensure locale is valid before using it
	if (!hasLocale(routing.locales, locale)) {
		notFound()
	}

	const t = await getTranslations({
		locale,
		namespace: "AccessibilityPage",
	})
	const alternates = getLocalizedMetadataAlternates("/accessibility", locale)

	return {
		title: t("metadata.title"),
		description: t("metadata.description"),
		keywords: t.raw(
			"metadata.keywords",
		) as (typeof messages)["AccessibilityPage"]["metadata"]["keywords"],
		openGraph: {
			...(t.raw(
				"metadata.openGraph",
			) as (typeof messages)["AccessibilityPage"]["metadata"]["openGraph"]),
			url: alternates.canonical,
		},
		twitter: {
			card: "summary_large_image",
			title: t("metadata.title"),
			description: t("metadata.description"),
			creator: "@faceartow",
		},
		alternates,

		robots: {
			index: true,
			follow: true,
			googleBot: {
				index: true,
				follow: true,
			},
		},
	} satisfies Metadata
}

export default async function AccessibilityPage({
	params,
}: PageProps<"/[locale]/accessibility">) {
	const { locale } = await params
	if (!hasLocale(routing.locales, locale)) notFound()
	const t = await getTranslations({ locale, namespace: "Navigation" })

	return (
		<>
			<BreadcrumbSchema
				homeName={t("home")}
				currentName={t("accessibility")}
				currentUrl={
					getLocalizedMetadataAlternates("/accessibility", locale).canonical
				}
			/>
			<PageLayout hideNavbar>
				<AccessibilityClient />
			</PageLayout>
		</>
	)
}
