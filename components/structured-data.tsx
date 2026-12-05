import type { Locale } from "next-intl"
import { myEmailAddress, phoneNumber, siteUrl } from "@/config"

export function StructuredData({ locale }: { locale: Locale }) {
	const denise = {
		"@type": "Person",
		"@id": `${siteUrl}/#denise-winberger`,
		name: "Denise Winberger",
		alternateName: ["Denise Aeschbacher", "Denise Winberger-Aeschbacher"],
		givenName: "Denise",
		familyName: "Winberger",
		jobTitle: "Face Painter",
		worksFor: {
			"@id": siteUrl,
		},
		sameAs: ["https://www.instagram.com/faceartow"],
	}

	const jsonLd = {
		"@context": "https://schema.org",
		"@type": ["Organization", "LocalBusiness"],
		name: "Face Art Obwalden",
		alternateName: "Face Art Obwalden",
		image: `${siteUrl}/logo.png`,
		logo: {
			"@type": "ImageObject",
			url: `${siteUrl}/logo.png`,
			width: 1024,
			height: 1024,
		},
		"@id": siteUrl,
		url: siteUrl,
		telephone: phoneNumber,
		email: myEmailAddress,
		priceRange: "$$",
		founder: denise,
		employee: denise,
		address: {
			"@type": "PostalAddress",
			addressLocality: "Sarnen",
			addressRegion: "Obwalden",
			addressCountry: "CH",
		},
		areaServed: [
			{ "@type": "AdministrativeArea", name: "Central Switzerland" },
			{ "@type": "Place", name: "German-speaking Switzerland" },
			{ "@type": "Country", name: "Switzerland" },
		],
		sameAs: [
			"https://www.instagram.com/faceartow",
			// Add additional social media URLs
		],
		description:
			locale === "de"
				? "Professionelles Kinderschminken für Geburtstage, Feste und Events in der Deutschschweiz. Zuhause in Sarnen, Obwalden, mit weiteren Einsatzorten in der Schweiz auf Anfrage."
				: "Professional face painting for birthdays, celebrations, and events across German-speaking Switzerland. Based in Sarnen, Obwalden, with other Swiss locations available by arrangement.",
	}

	return (
		<script
			type="application/ld+json"
			// biome-ignore lint/security/noDangerouslySetInnerHtml: It is okay here
			dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
		/>
	)
}
