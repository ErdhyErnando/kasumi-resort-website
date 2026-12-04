/**
 * Client logic for <BookingCard>: custom calendar popover, steppers, area
 * listbox, and the WhatsApp message/link they produce. Initialized on every
 * `astro:page-load`; listeners from the previous page are aborted first.
 */

interface BookingConfig {
	mode: "villa" | "camping";
	name: string;
	price: number;
	locale: string;
	whatsapp: string;
	template: string;
	notSelected: string;
	estimate: string;
	nightsValue: string;
	guestsValue: string;
	areaAny: string;
	fixedArea: string;
}

interface BookingState {
	date: Date | null;
	nights: number;
	guests: number;
	area: string;
}

let bookingAbort: AbortController | null = null;

const DAY_BASE =
	"pressable flex h-9 items-center justify-center rounded-full text-sm tabular-nums transition-colors";
const DAY_DEFAULT = "text-dark hover:bg-highlight";
const DAY_SELECTED = "bg-primary font-semibold text-highlight";
const DAY_TODAY = "ring-1 ring-inset ring-primary/40";
const DAY_DISABLED = "pointer-events-none text-dark/25";

function startOfDay(date: Date): Date {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function sameDay(a: Date | null, b: Date | null): boolean {
	return (
		!!a &&
		!!b &&
		a.getFullYear() === b.getFullYear() &&
		a.getMonth() === b.getMonth() &&
		a.getDate() === b.getDate()
	);
}

function formatIdr(value: number): string {
	return `Rp${value.toLocaleString("id-ID")}`;
}

function fill(template: string, values: Record<string, string>): string {
	return template.replace(/{(\w+)}/g, (_, key: string) => values[key] ?? "");
}

/** Wire every booking card on the current page. */
export function initBookingCards(): void {
	bookingAbort?.abort();
	bookingAbort = new AbortController();
	const { signal } = bookingAbort;

	document.querySelectorAll<HTMLElement>("[data-booking]").forEach((card) => {
		let config: BookingConfig;
		try {
			config = JSON.parse(card.dataset.config ?? "") as BookingConfig;
		} catch {
			return;
		}
		initCard(card, config, signal);
	});
}

function initCard(
	card: HTMLElement,
	config: BookingConfig,
	signal: AbortSignal,
): void {
	const state: BookingState = {
		date: null,
		nights: 1,
		guests: 1,
		area: config.fixedArea || config.areaAny,
	};

	const send = card.querySelector<HTMLAnchorElement>("[data-booking-send]");
	const estimateLabel = card.querySelector<HTMLElement>(
		"[data-estimate-label]",
	);
	const estimateTotal = card.querySelector<HTMLElement>(
		"[data-estimate-total]",
	);
	const longDate = new Intl.DateTimeFormat(config.locale, {
		day: "numeric",
		month: "long",
		year: "numeric",
	});

	function update(): void {
		const nights = String(state.nights);
		if (estimateLabel && estimateTotal && config.price > 0) {
			estimateLabel.textContent = fill(config.estimate, {
				price: formatIdr(config.price),
				n: nights,
			});
			estimateTotal.textContent = formatIdr(config.price * state.nights);
		}
		if (!send) return;
		const message = fill(config.template, {
			name: config.name,
			area: state.area,
			date: state.date ? longDate.format(state.date) : config.notSelected,
			nights,
			guests: String(state.guests),
		});
		send.href = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
	}

	// ── Steppers ───────────────────────────────────────────────────────
	card.querySelectorAll<HTMLElement>("[data-stepper]").forEach((stepper) => {
		const key = stepper.dataset.stepper === "guests" ? "guests" : "nights";
		const min = Number(stepper.dataset.min ?? 1);
		const max = Number(stepper.dataset.max ?? 99);
		const output = stepper.querySelector<HTMLElement>("[data-step-value]");
		const buttons = stepper.querySelectorAll<HTMLButtonElement>("[data-step]");
		state[key] = Number(stepper.dataset.value ?? min);

		const render = (): void => {
			if (output) output.textContent = String(state[key]);
			buttons.forEach((button) => {
				const dir = Number(button.dataset.step);
				button.disabled = dir < 0 ? state[key] <= min : state[key] >= max;
			});
		};
		buttons.forEach((button) => {
			button.addEventListener(
				"click",
				() => {
					const dir = Number(button.dataset.step);
					state[key] = Math.min(max, Math.max(min, state[key] + dir));
					render();
					update();
				},
				{ signal },
			);
		});
		render();
	});

	initAreaPicker(card, state, update, signal);
	initCalendar(card, config, state, update, signal);
	update();
}

// ── Area listbox ─────────────────────────────────────────────────────────
function initAreaPicker(
	card: HTMLElement,
	state: BookingState,
	update: () => void,
	signal: AbortSignal,
): void {
	const root = card.querySelector<HTMLElement>("[data-area-picker]");
	if (!root) return;
	const button = root.querySelector<HTMLButtonElement>("[data-area-button]");
	const list = root.querySelector<HTMLElement>("[data-area-list]");
	const value = root.querySelector<HTMLElement>("[data-area-value]");
	if (!button || !list || !value) return;
	const options = Array.from(
		list.querySelectorAll<HTMLElement>("[data-area-option]"),
	);
	let active = 0;

	const setActive = (i: number): void => {
		active = (i + options.length) % options.length;
		options.forEach((option, j) => {
			option.dataset.active = String(j === active);
		});
		options[active]?.scrollIntoView({ block: "nearest" });
	};
	const open = (): void => {
		list.hidden = false;
		button.setAttribute("aria-expanded", "true");
		const selected = options.findIndex(
			(option) => option.getAttribute("aria-selected") === "true",
		);
		setActive(Math.max(0, selected));
		list.focus();
	};
	const close = (refocus = true): void => {
		if (list.hidden) return;
		list.hidden = true;
		button.setAttribute("aria-expanded", "false");
		if (refocus) button.focus();
	};
	const choose = (i: number): void => {
		const option = options[i];
		if (!option) return;
		options.forEach((o) => {
			o.setAttribute("aria-selected", String(o === option));
		});
		state.area = option.dataset.areaOption ?? state.area;
		value.textContent = state.area;
		update();
		close();
	};

	button.addEventListener("click", () => (list.hidden ? open() : close()), {
		signal,
	});
	button.addEventListener(
		"keydown",
		(event) => {
			if (event.key === "ArrowDown" || event.key === "ArrowUp") {
				event.preventDefault();
				open();
			}
		},
		{ signal },
	);
	list.addEventListener(
		"keydown",
		(event) => {
			if (event.key === "ArrowDown") setActive(active + 1);
			else if (event.key === "ArrowUp") setActive(active - 1);
			else if (event.key === "Home") setActive(0);
			else if (event.key === "End") setActive(options.length - 1);
			else if (event.key === "Enter" || event.key === " ") choose(active);
			else if (event.key === "Escape") close();
			else if (event.key === "Tab") close(false);
			else return;
			event.preventDefault();
		},
		{ signal },
	);
	options.forEach((option, i) => {
		option.addEventListener("click", () => choose(i), { signal });
		option.addEventListener("pointermove", () => setActive(i), { signal });
	});
	document.addEventListener(
		"pointerdown",
		(event) => {
			if (!root.contains(event.target as Node)) close(false);
		},
		{ signal },
	);
}

// ── Calendar popover ───────────────────────────────────────────────────────
function initCalendar(
	card: HTMLElement,
	config: BookingConfig,
	state: BookingState,
	update: () => void,
	signal: AbortSignal,
): void {
	const root = card.querySelector<HTMLElement>("[data-date-picker]");
	if (!root) return;
	const button = root.querySelector<HTMLButtonElement>("[data-date-button]");
	const value = root.querySelector<HTMLElement>("[data-date-value]");
	const panel = root.querySelector<HTMLElement>("[data-calendar]");
	const title = root.querySelector<HTMLElement>("[data-cal-title]");
	const weekdays = root.querySelector<HTMLElement>("[data-cal-weekdays]");
	const grid = root.querySelector<HTMLElement>("[data-cal-grid]");
	const prev = root.querySelector<HTMLButtonElement>("[data-cal-prev]");
	const next = root.querySelector<HTMLButtonElement>("[data-cal-next]");
	if (!button || !value || !panel || !title || !weekdays || !grid) return;
	if (!prev || !next) return;

	const today = startOfDay(new Date());
	const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
	let view = new Date(thisMonth);
	let focusDate = new Date(today);

	const monthFmt = new Intl.DateTimeFormat(config.locale, {
		month: "long",
		year: "numeric",
	});
	const dayLabelFmt = new Intl.DateTimeFormat(config.locale, {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric",
	});
	const fieldFmt = new Intl.DateTimeFormat(config.locale, {
		weekday: "short",
		day: "numeric",
		month: "short",
		year: "numeric",
	});

	// Monday-first weekday initials (2024-01-01 was a Monday).
	const weekdayFmt = new Intl.DateTimeFormat(config.locale, {
		weekday: "short",
	});
	weekdays.innerHTML = Array.from({ length: 7 }, (_, i) => {
		const label = weekdayFmt.format(new Date(2024, 0, 1 + i)).slice(0, 3);
		return `<span>${label}</span>`;
	}).join("");

	const render = (focus = false): void => {
		title.textContent = monthFmt.format(view);
		prev.disabled = view <= thisMonth;
		const lead = (view.getDay() + 6) % 7; // Monday-first offset
		const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
		const cells: string[] = [];
		for (let i = 0; i < lead; i++) cells.push("<span></span>");
		for (let d = 1; d <= days; d++) {
			const date = new Date(view.getFullYear(), view.getMonth(), d);
			const past = date < today;
			const selected = sameDay(date, state.date);
			const classes = [
				DAY_BASE,
				past ? DAY_DISABLED : selected ? DAY_SELECTED : DAY_DEFAULT,
				sameDay(date, today) && !selected ? DAY_TODAY : "",
			].join(" ");
			cells.push(
				`<button type="button" role="gridcell" data-day="${d}" class="${classes}" tabindex="${sameDay(date, focusDate) ? 0 : -1}" aria-label="${dayLabelFmt.format(date)}"${selected ? ' aria-selected="true"' : ""}${past ? " disabled" : ""}>${d}</button>`,
			);
		}
		grid.innerHTML = cells.join("");
		if (focus) {
			grid.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
		}
	};

	const open = (): void => {
		focusDate = state.date ? new Date(state.date) : new Date(today);
		view = new Date(focusDate.getFullYear(), focusDate.getMonth(), 1);
		panel.hidden = false;
		button.setAttribute("aria-expanded", "true");
		render(true);
	};
	const close = (refocus = true): void => {
		if (panel.hidden) return;
		panel.hidden = true;
		button.setAttribute("aria-expanded", "false");
		if (refocus) button.focus();
	};
	const moveFocus = (days: number): void => {
		const target = new Date(focusDate);
		target.setDate(target.getDate() + days);
		if (target < today) return;
		focusDate = target;
		view = new Date(target.getFullYear(), target.getMonth(), 1);
		render(true);
	};

	button.addEventListener("click", () => (panel.hidden ? open() : close()), {
		signal,
	});
	prev.addEventListener(
		"click",
		() => {
			view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
			render();
		},
		{ signal },
	);
	next.addEventListener(
		"click",
		() => {
			view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
			render();
		},
		{ signal },
	);
	grid.addEventListener(
		"click",
		(event) => {
			const day = (event.target as Element | null)?.closest<HTMLElement>(
				"[data-day]",
			);
			if (!day || day.hasAttribute("disabled")) return;
			state.date = new Date(
				view.getFullYear(),
				view.getMonth(),
				Number(day.dataset.day),
			);
			value.textContent = fieldFmt.format(state.date);
			value.classList.remove("text-dark/50");
			update();
			close();
		},
		{ signal },
	);
	grid.addEventListener(
		"keydown",
		(event) => {
			const moves: Record<string, number> = {
				ArrowLeft: -1,
				ArrowRight: 1,
				ArrowUp: -7,
				ArrowDown: 7,
			};
			const delta = moves[event.key];
			if (delta === undefined) return;
			event.preventDefault();
			moveFocus(delta);
		},
		{ signal },
	);
	grid.addEventListener(
		"focusin",
		(event) => {
			const day = (event.target as Element | null)?.closest<HTMLElement>(
				"[data-day]",
			);
			if (day)
				focusDate = new Date(
					view.getFullYear(),
					view.getMonth(),
					Number(day.dataset.day),
				);
		},
		{ signal },
	);
	panel.addEventListener(
		"keydown",
		(event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				close();
			}
		},
		{ signal },
	);
	document.addEventListener(
		"pointerdown",
		(event) => {
			if (!root.contains(event.target as Node)) close(false);
		},
		{ signal },
	);
}
