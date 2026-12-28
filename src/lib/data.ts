// Everything the site says about Johnny lives here.
// Edit this file to update the site; the components just render it.

export const profile = {
	name: 'Johnny Patino',
	handle: 'johonny',
	school: 'University of Maryland',
	year: 'Sophomore',
	degree: 'B.S. Computer Engineering',
	minor: 'Entrepreneurship in Technology',
	// The day the first line of code got written. Drives the uptime counter.
	codingSince: '2020-07-14T00:00:00',
	github: 'https://github.com/johonnyy',
	// Add an email or LinkedIn here and it shows up in ./contact automatically.
	email: '',
	linkedin: ''
};

export type Venture = {
	id: string;
	name: string;
	tagline: string;
	role: string;
	period: string;
	status: string;
	/** Big numbers shown on the card. */
	stats: { value: string; label: string }[];
	body: string[];
	/** Optional numbered list, rendered under storyTitle (default HISTORY). */
	story?: string[];
	storyTitle?: string;
	/** Optional monthly table, rendered as RESULTS. */
	results?: {
		caption: string;
		cols: string[];
		rows: (string | number)[][];
		barCol: number;
		note?: string;
	};
	extraResults?: string[];
	tech: { title: string; text: string }[];
	/** Problems worth writing about. Man pages call this section BUGS. */
	bugs: { title: string; text: string }[];
	upcoming?: { title: string; text: string };
	stack: string[];
	links: { label: string; url: string }[];
};

export const ventures: Venture[] = [
	{
		id: 'freecallme',
		name: 'FreeCallMe',
		tagline: 'Browser-based calling to real phones worldwide.',
		role: 'Owner and solo developer',
		period: 'May 2026 - present',
		status: 'LIVE',
		stats: [
			{ value: '$700', label: 'purchase price' },
			{ value: '26,475', label: 'registered accounts' },
			{ value: '23,657', label: 'connected phone calls' },
			{ value: '33', label: 'country codes reached' }
		],
		body: [
			'I bought FreeCallMe as an aging WordPress site and rebuilt it as a full calling platform. I handle everything: the WebRTC and phone calling, carrier routing, fraud prevention, payments, mobile apps and growth.',
			'Browser-to-browser voice and video calls are free through a shared link, for up to 20 people. Calls to real landlines and mobiles are paid by the minute, with the rate shown before you dial. It also opens US toll-free numbers to people abroad, rents US numbers with voicemail from $7.99 a month, and offers free phone tools: number lookup, a call cost calculator and a call quality test.'
		],
		story: [
			'Bought it on Flippa in May 2026: a WordPress site with a PHP signaling backend, making about $20 a month in profit.',
			'Replaced the whole stack with a custom Next.js app, keeping the old URL structure to protect search rankings.',
			'Added calls to real phone numbers, which turned a free video-calling site into a product people pay for.',
			'Shipped iOS (approved September 2026), then Android.',
			'Added recurring revenue: number rentals first, then an unlimited US and Canada plan with auto top-up.'
		],
		results: {
			caption: 'new accounts by month, 2026',
			cols: ['month', 'new accts', 'calls', 'gross'],
			rows: [
				['Jul', 1387, 1048, '$57'],
				['Aug', 2270, 1263, '$197'],
				['Sep', 3704, 2324, '$333'],
				['Oct', 6652, 4677, '$909'],
				['Nov', 7045, 7301, '$830'],
				['Dec*', 5147, 7044, '$1,159']
			],
			barCol: 1,
			note: '* December to the 28th. Gross sales are before refunds, fees and carrier costs. Figures come from the production database.'
		},
		extraResults: [
			'About 500 paying accounts',
			'About 36,700 minutes of connected phone calls',
			'About $560 profit in December (my own estimate), up from about $20 a month at purchase',
			'Growth is mainly organic search: 18+ articles, comparison pages and free tools'
		],
		tech: [
			{
				title: 'Browser calling',
				text: 'WebRTC carries one-to-one calls directly between browsers. Group rooms go through a media server, because direct connections degrade past four to six people.'
			},
			{
				title: 'Least-cost routing',
				text: 'Compares carrier rates by number prefix to pick the cheapest route. One rate deck alone had about 163,000 rows.'
			},
			{
				title: 'Fraud prevention',
				text: 'Risk scoring, rate limits, destination blocklists and detection for many accounts targeting one number. These rules have stopped 5,431 signups and more than 30,000 call attempts.'
			},
			{
				title: 'Payments',
				text: 'Prepaid credit and subscriptions across Stripe, PayPal, Apple and Google, all feeding one finance ledger.'
			},
			{
				title: 'Compliance',
				text: 'Registered in the FCC Robocall Mitigation Database. Calls carry STIR/SHAKEN Level A attestation through its carriers.'
			}
		],
		bugs: [
			{
				title: 'Fraud nearly stopped the business.',
				text: 'A carrier disabled my account over fraudulent traffic. I moved US and Canada calling to a new carrier and shipped the first phase of fraud controls, with about 10 hours of downtime.'
			},
			{
				title: 'Checkout was quietly broken.',
				text: 'A bad Stripe domain setting had disabled Apple Pay and Google Pay without any error. I traced part of the checkout abandonment to it and fixed it.'
			},
			{
				title: '"Free" had to make money.',
				text: 'I limited the free tier to one call. Purchases rose and carrier costs fell.'
			}
		],
		stack: [
			'Next.js',
			'TypeScript',
			'Tailwind',
			'Supabase',
			'WebRTC',
			'Twilio',
			'SignalWire',
			'Stripe',
			'PayPal',
			'Vercel',
			'Cloudflare',
			'PostHog'
		],
		links: [{ label: 'freecallme.com', url: 'https://freecallme.com' }]
	},
	{
		id: 'unify',
		name: 'Unify',
		tagline: 'One app for campus life: marketplace, chats, events and tickets.',
		role: 'Co-founder and CTO, team of ~7',
		period: '2026 - present',
		status: 'LIVE @ UMD + EDINBURGH',
		stats: [
			{ value: '500', label: 'new users in 4 days (Edinburgh)' },
			{ value: '500+', label: 'tickets sold in-app' },
			{ value: '2', label: 'universities live' },
			{ value: '$5k', label: 'incubator funding' }
		],
		body: [
			'Students usually need a separate app for each part of campus life. Unify brings the student marketplace, group chats, events and ticketing into one app, limited to people with a verified university email.',
			'As co-founder and CTO, I built the original web app, most of the mobile app, and the payments and backend that run it. I work on the product with Javi, our development lead; Jake is CEO, and the rest of the team covers operations, partnerships, social media and design.'
		],
		storyTitle: 'FEATURES',
		story: [
			'Marketplace: secondhand buying and selling between students with no selling fees. AI turns photos into a listing with a title, description, category and suggested price.',
			'Messaging: group chats for students, clubs and societies.',
			'Events and tickets: an event feed, in-app checkout and ticket scanning.',
			'Student ID: a digital ID with a QR code, used for societies and local discounts.',
			'Unify Collect: pickup, summer storage and resale for students moving out.'
		],
		extraResults: [
			'A large number of Edinburgh societies on the platform, with football trial signups run through it',
			'First revenue from ticket sales and fees',
			'On the App Store since September 2026, after about six weeks of review'
		],
		tech: [
			{
				title: 'One backend, several products',
				text: 'The mobile app, admin dashboard and organization portal share a single Postgres database on Supabase.'
			},
			{
				title: 'Ticketing payments',
				text: 'Stripe Connect with direct charges, so each organizer is the merchant of record. Checkout stays inside Unify, while payment volume and refund responsibility sit with the organizer.'
			},
			{
				title: 'Marketplace trust',
				text: 'Payment is held until the item is handed over. The terms of service also cover child safety and content moderation.'
			},
			{
				title: 'Everything else',
				text: 'Email systems (including reminders for unverified users), the admin dashboard and partner portal, and hosting and deployment for every Unify site.'
			}
		],
		bugs: [
			{
				title: 'Two campuses, two markets.',
				text: 'Maryland students already use GroupMe, LineLeap and Depop. Edinburgh had nothing covering all of those jobs, so Unify grew faster there. Lesson: start where the gap is widest.'
			}
		],
		upcoming: {
			title: 'Organizations',
			text: "A module for running campus leagues inside Unify, starting with Edinburgh's intramural program of about 180 teams: teams, fixtures, referees, pitches, kits and messaging. Each team gets a shared pot, so league money stops sitting in one student's personal bank account. Designed to extend to other universities and Greek life."
		},
		stack: ['React Native', 'Expo', 'Next.js', 'Tailwind', 'Supabase', 'Stripe Connect', 'Vercel'],
		links: [{ label: 'unifymarketplace.com', url: 'https://unifymarketplace.com' }]
	},
	{
		id: 'jarggin',
		name: 'Jarggin',
		tagline: 'Learn a language by actually using it.',
		role: 'Founder and developer',
		period: '2024',
		status: 'LIVE',
		stats: [],
		body: [
			'An online tool that teaches languages through AI-generated exercises that adapt to what you get wrong.',
			'Shipped to a real domain with its own blog for lessons and updates.'
		],
		tech: [],
		bugs: [],
		stack: ['SvelteKit', 'AI', 'TypeScript'],
		links: [
			{ label: 'jarggin.com', url: 'https://jarggin.com' },
			{ label: 'source', url: 'https://github.com/johonnyy/Jarggin' }
		]
	}
];

export type Project = {
	id: string;
	name: string;
	year: string;
	lang: string;
	summary: string;
	detail: string;
	url?: string;
	repo?: string;
};

// Smaller builds, newest first. Picked from github.com/johonnyy.
export const projects: Project[] = [
	{
		id: 'amber-v2',
		name: 'amber',
		year: '2026',
		lang: 'Python',
		summary: 'Cloud voice assistant. Talks back sentence by sentence.',
		detail:
			'A personal AI voice backend with no UI of its own: earpieces, a Raspberry Pi or a browser tab just stream audio to it. Whisper for speech-to-text, streaming LLM replies split into sentences so the first one plays before the rest exists, persistent memory, tools, and its own MCP server so other agents can query it.',
		repo: 'https://github.com/johonnyy/amber-v2'
	},
	{
		id: 'aperture',
		name: 'aperture',
		year: '2026',
		lang: 'TypeScript',
		summary: "Amber's desktop client. Watch an AI turn frame by frame.",
		detail:
			'An Electron app that chats with Amber, replays each turn step by step instead of hiding it, and lets her run commands on your servers over SSH. Cross-platform release builds through a GitHub Actions matrix.',
		repo: 'https://github.com/johonnyy/aperture'
	},
	{
		id: 'bloom',
		name: 'bloom',
		year: '2026',
		lang: 'Python',
		summary: 'Define an agent as a row in a table, not a repo.',
		detail:
			'An agent spawner: an agent is a system prompt, a model tier and a set of connections (OAuth, API keys, MCP servers). Describe one in plain English and its builder researches the service and writes the config for you.',
		repo: 'https://github.com/johonnyy/bloom'
	},
	{
		id: 'agent-runtime',
		name: 'agent-runtime',
		year: '2026',
		lang: 'Python',
		summary: 'The shared agent loop every service above imports.',
		detail:
			'Call the model, run the tools it asks for, feed results back, repeat. Streaming, token-level tool-call reassembly, cost tracking and stop conditions, in one library. Paired with agent-mcp-py, which turns any app into an authenticated MCP server (175 tests).',
		repo: 'https://github.com/johonnyy/agent-runtime'
	},
	{
		id: 'stackmigo',
		name: 'stackmigo',
		year: '2026',
		lang: 'TypeScript',
		summary: 'AI receptionist for businesses that live on the phone.',
		detail:
			'Answers every call, books appointments, screens callers and texts the owner the details. Aimed at home-service companies and dental offices. Landing site in Next.js 16 plus an audit dashboard.',
		url: 'https://stackmigo.vercel.app',
		repo: 'https://github.com/johonnyy/stackmigo'
	},
	{
		id: 'teletino',
		name: 'teletino',
		year: '2026',
		lang: 'TypeScript',
		summary: 'Telephony experiment, deployed on Vercel.',
		detail: 'A TypeScript telephony side project.',
		url: 'https://teletino.vercel.app'
	},
	{
		id: 'enes100',
		name: 'enes100',
		year: '2025',
		lang: 'C++',
		summary: 'Firmware for an autonomous course robot at UMD.',
		detail:
			'Data-team code for ENES100, the University of Maryland engineering design course where teams build an autonomous vehicle that navigates an arena and completes a mission.',
		repo: 'https://github.com/johonnyy/ENES100-Data-Team'
	},
	{
		id: 'djs-init',
		name: 'djs-init',
		year: '2025',
		lang: 'JavaScript',
		summary: 'npx CLI that scaffolds Discord.js bots.',
		detail:
			'Pick the features you want (slash commands, database, voice) and it generates the folder structure and starter code. Published so anyone can run `npx djs-init`.',
		repo: 'https://github.com/johonnyy/djs-init'
	},
	{
		id: 'cashtrack',
		name: 'cashtrack',
		year: '2023',
		lang: 'Svelte',
		summary: 'Tip tracker I built for my own job.',
		detail:
			'Logs shifts and estimates what you will make in tips. Built because I needed it, then deployed for real.',
		url: 'https://cashtrack.johonny.dev',
		repo: 'https://github.com/johonnyy/CashTrack'
	},
	{
		id: 'amber-v1',
		name: 'amber (v1)',
		year: '2023',
		lang: 'Python',
		summary: 'The original "Hey Amber" assistant, inspired by Jarvis.',
		detail:
			'Wake-word detection with Porcupine, Azure speech in and out, OpenAI function calling to pick what to run, a web dashboard, a plugin system, and a self-updater that pulls from GitHub when you ask it to.',
		repo: 'https://github.com/johonnyy/amber'
	},
	{
		id: 'discord-earth',
		name: 'discord-earth',
		year: '2020',
		lang: 'JavaScript',
		summary: 'One of the first things I ever shipped. Age 13.',
		detail: 'A Discord project from the summer I started teaching myself to code.',
		repo: 'https://github.com/johonnyy/Discord-Earth'
	}
];

export const skills: { group: string; items: string[] }[] = [
	{ group: 'languages', items: ['TypeScript', 'JavaScript', 'Python', 'C++', 'Java', 'C#'] },
	{ group: 'frontend', items: ['Svelte / SvelteKit', 'React', 'Next.js', 'Tailwind', 'Electron'] },
	{ group: 'mobile', items: ['React Native', 'Expo', 'App Store + Play Store'] },
	{
		group: 'backend',
		items: ['Node.js', 'Supabase / Postgres', 'FastAPI', 'SQLite', 'WebSockets']
	},
	{
		group: 'telecom',
		items: ['WebRTC', 'Twilio', 'SignalWire', 'least-cost routing', 'STIR/SHAKEN']
	},
	{ group: 'payments', items: ['Stripe', 'Stripe Connect', 'PayPal', 'Apple / Google IAP'] },
	{ group: 'ai', items: ['LLM agents', 'MCP servers', 'Whisper / TTS', 'OpenAI', 'OpenRouter'] },
	{ group: 'ops', items: ['Linux', 'Docker', 'GitHub Actions', 'Vercel', 'Cloudflare', 'PostHog'] }
];

export const timeline: { when: string; what: string }[] = [
	{ when: '2020', what: 'Age 13. Teaches himself to code. First projects are Discord bots.' },
	{ when: '2023', what: 'First voice assistant (Amber v1). CashTrack goes live.' },
	{ when: '2024', what: 'Launches Jarggin.' },
	{ when: '2025', what: 'Starts at the University of Maryland. Computer Engineering.' },
	{ when: '2026', what: 'Co-founds Unify as CTO. Builds the Amber agent ecosystem.' },
	{ when: 'May 26', what: 'Buys FreeCallMe on Flippa for $700. Rebuilds it from scratch.' },
	{ when: 'Sep 26', what: 'FreeCallMe and Unify both land on the App Store.' },
	{ when: 'Dec 26', what: 'FreeCallMe passes 26,000 accounts. Unify live at UMD and Edinburgh.' }
];
