/**
 * Page animation orchestration.
 *
 * GSAP is loaded lazily: pages that contain no animated elements
 * (`[data-animate]`, hero headline) never download the animation bundle.
 * Must be called on every `astro:page-load` event to re-bind animations
 * after view-transition swaps.
 */

/** Pathname before the current view-transition swap (in-memory, SPA only). */
let previousPath = "";

/**
 * Record the outgoing pathname before Astro swaps page content.
 * Called on `astro:before-swap` from BaseLayout.
 */
export function trackNavigationPath(): void {
	previousPath = window.location.pathname;
}

function isVillaIndexPath(path: string): boolean {
	return /^\/(id|en)\/villa\/?$/.test(path);
}

function isVillaDetailPath(path: string): boolean {
	return /^\/(id|en)\/villa\/[^/]+\/?$/.test(path);
}

/** Skip entrance animations when returning to the listing from a villa detail page. */
function isReturningToVillaIndex(): boolean {
	const current = window.location.pathname;
	return isVillaIndexPath(current) && isVillaDetailPath(previousPath);
}

/** True when the current page has elements that need animating. */
function pageNeedsAnimations(): boolean {
	return document.querySelector("[data-animate], #hero-headline") !== null;
}

/**
 * Kill all ScrollTrigger instances and re-initialize page animations.
 * No-op (with no GSAP download) on pages without animated elements.
 * Called on `astro:page-load` from BaseLayout.
 */
export async function initAnimations(): Promise<void> {
	if (!pageNeedsAnimations()) return;

	// Honor prefers-reduced-motion (issue #18): reveal everything
	// immediately WITHOUT downloading the GSAP bundle. This also covers
	// #hero-headline, which GSAP's fromTo would otherwise hide inline.
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		document
			.querySelectorAll<HTMLElement>(
				'[data-animate="fade-up"], [data-animate="stagger"], [data-animate="stagger"] > *, #hero-headline, #hero-headline span',
			)
			.forEach((el) => {
				el.style.opacity = "1";
				el.style.transform = "none";
			});
		return;
	}

	const { gsap, ScrollTrigger } = await import("./gsap");

	// Kill all existing ScrollTrigger instances from previous page
	ScrollTrigger.getAll().forEach((t) => {
		t.kill();
	});
	ScrollTrigger.refresh();

	const skipEntrance = isReturningToVillaIndex();

	// ── Fade-up on scroll (soft: 0.7s, 24px, expo.out ≈ custom ease-out) ─
	const fadeUpElements = document.querySelectorAll('[data-animate="fade-up"]');
	fadeUpElements.forEach((el) => {
		if (skipEntrance) {
			revealImmediately(gsap, el);
			return;
		}

		gsap.fromTo(
			el,
			{ opacity: 0, y: 24 },
			{
				opacity: 1,
				y: 0,
				duration: 0.7,
				// Optional per-element stagger, e.g. data-animate-delay="0.08".
				delay: Number((el as HTMLElement).dataset.animateDelay) || 0,
				ease: "expo.out",
				scrollTrigger: {
					trigger: el,
					start: "top 88%",
					once: true,
				},
			},
		);
	});

	// ── Stagger fade-in for card grids ─────────────────────────────────
	const staggerGroups = document.querySelectorAll('[data-animate="stagger"]');
	staggerGroups.forEach((group) => {
		if (skipEntrance) {
			revealImmediately(gsap, group.children);
			return;
		}

		const children = group.children;
		gsap.fromTo(
			children,
			{ opacity: 0, y: 20 },
			{
				opacity: 1,
				y: 0,
				duration: 0.65,
				stagger: 0.09,
				ease: "expo.out",
				scrollTrigger: {
					trigger: group,
					start: "top 85%",
					once: true,
				},
			},
		);
	});
}

/** Reveal elements immediately without animating (used when skipping entrances). */
function revealImmediately(
	gsap: typeof import("./gsap").gsap,
	targets: Element | Element[] | HTMLCollection,
): void {
	const elements = Array.isArray(targets)
		? targets
		: targets instanceof HTMLCollection
			? Array.from(targets)
			: [targets];
	gsap.set(elements, { opacity: 1, y: 0, clearProps: "transform" });
}
