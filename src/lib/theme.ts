import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export type Phosphor = 'green' | 'amber';

function initial(): Phosphor {
	if (!browser) return 'green';
	return document.documentElement.dataset.theme === 'amber' ? 'amber' : 'green';
}

export const phosphor = writable<Phosphor>(initial());

if (browser) {
	phosphor.subscribe((t) => {
		document.documentElement.dataset.theme = t;
		try {
			localStorage.setItem('phosphor', t);
		} catch {
			/* private mode: fine, it just won't stick */
		}
	});
}

export function togglePhosphor() {
	phosphor.update((t) => (t === 'green' ? 'amber' : 'green'));
}
