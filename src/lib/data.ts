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
	body: string[];
	stack: string[];
	status: string;
	url?: string;
	repo?: string;
};

// The three headliners. TODO(johnny): check the FreeCallMe and Unify copy —
// their repos are private, so these blurbs are drafts.
export const ventures: Venture[] = [
	{
		id: 'freecallme',
		name: 'FreeCallMe',
		tagline: 'Phone calls, minus the phone bill.',
		body: [
			'A calling platform that ships on two fronts: a web app and a mobile client.',
			'Both written in TypeScript, both in active development.'
		],
		stack: ['TypeScript', 'Web', 'Mobile', 'Vercel'],
		status: 'ACTIVE',
		url: 'https://freecallme.vercel.app'
	},
	{
		id: 'unify',
		name: 'Unify',
		tagline: 'One place for the things that are usually in five.',
		body: ['Unify pulls scattered tools and accounts into one interface so you stop tab-hopping.'],
		stack: ['TypeScript'],
		status: 'ACTIVE'
	},
	{
		id: 'jarggin',
		name: 'Jarggin',
		tagline: 'Learn a language by actually using it.',
		body: [
			'An online tool that teaches languages through AI-generated exercises that adapt to what you get wrong.',
			'Shipped to a real domain with its own blog for lessons and updates.'
		],
		stack: ['SvelteKit', 'AI', 'TypeScript'],
		status: 'LIVE',
		url: 'https://jarggin.com',
		repo: 'https://github.com/johonnyy/Jarggin'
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
	{ group: 'backend', items: ['Node.js', 'FastAPI', 'SQLite', 'Firebase', 'WebSockets'] },
	{ group: 'ai', items: ['LLM agents', 'MCP servers', 'Whisper / TTS', 'OpenAI', 'OpenRouter'] },
	{ group: 'ops', items: ['Linux', 'Docker', 'GitHub Actions', 'Vercel', 'Raspberry Pi'] }
];

export const timeline: { when: string; what: string }[] = [
	{ when: '2020', what: 'Age 13. Teaches himself to code. First projects are Discord bots.' },
	{ when: '2023', what: 'First voice assistant (Amber v1). CashTrack goes live.' },
	{ when: '2024', what: 'Launches Jarggin.' },
	{ when: '2025', what: 'Starts at the University of Maryland. Computer Engineering.' },
	{ when: '2026', what: 'Sophomore. Building FreeCallMe, Unify and the Amber agent ecosystem.' }
];
