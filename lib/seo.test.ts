import { describe, expect, it } from "vitest"
import {
	getLocalizedLanguageAlternates,
	getLocalizedMetadataAlternates,
	getLocalizedUrl,
} from "@/lib/seo"

describe("localized SEO URLs", () => {
	it("uses the routing config to build localized canonical URLs", () => {
		expect(getLocalizedUrl("/", "de")).toBe("https://www.faceartow.ch/")
		expect(getLocalizedUrl("/", "en")).toBe("https://www.faceartow.ch/en")
		expect(getLocalizedUrl("/accessibility", "de")).toBe(
			"https://www.faceartow.ch/barrierefreiheit",
		)
		expect(getLocalizedUrl("/accessibility", "en")).toBe(
			"https://www.faceartow.ch/en/accessibility",
		)
	})

	it("returns reciprocal Swiss-German, Swiss-English, and default alternates", () => {
		expect(getLocalizedLanguageAlternates("/terms-conditions")).toEqual({
			"x-default": "https://www.faceartow.ch/agb",
			"de-CH": "https://www.faceartow.ch/agb",
			"en-CH": "https://www.faceartow.ch/en/terms-conditions",
		})
	})

	it("uses the current locale URL as canonical", () => {
		expect(
			getLocalizedMetadataAlternates("/accessibility", "en").canonical,
		).toBe("https://www.faceartow.ch/en/accessibility")
	})
})
