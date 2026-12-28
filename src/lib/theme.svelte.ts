import { browser } from '$app/env';

export type Phosphor = 'green' | 'amber';

function apply(t: Phosphor) {
	if (!browser) return;
	document.documentElement.dataset.theme = t;
	try {
		localStorage.setItem('phosphor', t);
	} catch {
		/* private mode: fine, it just won't stick */
	}
}

class Theme {
	// app.html already set the attribute before first paint; start from it.
	#current = $state<Phosphor>(
		browser && document.documentElement.dataset.theme === 'amber' ? 'amber' : 'green'
	);

	get current() {
		return this.#current;
	}

	set(t: Phosphor) {
		this.#current = t;
		apply(t);
	}

	toggle() {
		this.set(this.#current === 'green' ? 'amber' : 'green');
	}
}

export const theme = new Theme();
