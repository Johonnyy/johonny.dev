# johonny.dev

My personal site: a vintage CRT terminal with green (P1) and amber (P3) phosphor modes.

Built with SvelteKit. All the content (bio, ventures, projects, stack, timeline) lives in
`src/lib/data.ts`, so updating the site means editing that one file.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

Things to try on the site: number keys `1`-`6` jump between sections, `/` opens the shell,
and the shell understands `help`, `open <project>`, `theme amber`, and a few jokes.
