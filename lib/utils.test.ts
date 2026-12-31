import { afterEach, describe, expect, it, vi } from "vitest"
import { scrollToSection } from "@/lib/utils"

afterEach(() => {
	vi.unstubAllGlobals()
})

describe("scrollToSection", () => {
	it.each([
		{ behavior: undefined, expected: "smooth" },
		{ behavior: "instant" as const, expected: "instant" },
	])(
		"uses $expected scrolling with the requested offset",
		({ behavior, expected }) => {
			const scrollTo = vi.fn()
			vi.stubGlobal("window", { pageYOffset: 100, scrollTo })
			vi.stubGlobal("document", {
				documentElement: { style: { scrollBehavior: "" } },
				getElementById: () => ({ getBoundingClientRect: () => ({ top: 500 }) }),
			})

			scrollToSection("gallery", 80, behavior)

			expect(scrollTo).toHaveBeenCalledWith({ top: 520, behavior: expected })
		},
	)
})
