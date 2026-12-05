import { siteUrl } from "@/config"

export function BreadcrumbSchema({
	homeName,
	currentName,
	currentUrl,
}: {
	homeName: string
	currentName: string
	currentUrl: string
}) {
	const breadcrumbs = [
		{
			"@type": "ListItem",
			position: 1,
			name: homeName,
			item: siteUrl,
		},
		{
			"@type": "ListItem",
			position: 2,
			name: currentName,
			item: currentUrl,
		},
	]

	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: breadcrumbs,
	}

	return (
		<script
			type="application/ld+json"
			// biome-ignore lint/security/noDangerouslySetInnerHtml: It is okay here
			dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
		/>
	)
}
