# johonny.dev

My personal site: a vintage CRT terminal with green (P1) and amber (P3) phosphor modes.

Built with SvelteKit 3 and Svelte 5, deployed on Vercel. Needs Node 22.17 or newer.

All the content (bio, ventures, projects, stack, timeline) lives in
`src/lib/data.ts`, so updating the site means editing that one file.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run check    # type check
npm run lint     # prettier + eslint
```

Things to try on the site: number keys `1`-`6` jump between sections, `/` opens the shell,
and the shell understands `help`, `open <project>`, `theme amber`, and a few jokes.
