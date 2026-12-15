# SAMA Docs

**Don't swap alone.** English guides for SAMA users and developers. This independent Next.js site builds from Markdown and ships as static files. Reading and searching the docs requires no wallet, API keys or running backend.

## Local development

Use Node.js 22 or newer and pnpm 10.34.9.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3300](http://localhost:3300). During development, **Open app** and links in guides point to the separate SAMA frontend at [localhost:3200](http://localhost:3200). Run the frontend separately if you want to use those links.

## Edit a guide

1. Add or edit a trusted Markdown file in `content/`. The first line is an H1 for the navigation title, followed by a blank line, a plain-text summary paragraph and another blank line.
2. Use unique, plain-text H2 headings for the outline and search. Use root-relative links ending in a slash for internal guides. Use `{{app}}` for the frontend origin in Markdown links.
3. Register new filenames without the extension in `lib/docs.ts`. Optionally choose a sidebar icon in `components/navigation.tsx`.
4. Check the sidebar, section links, search results and mobile layout before committing. Markdown renders as trusted HTML. Never load it from unreviewed submissions.

The introduction is served at `/`. Other filenames become routes such as `/api/` and `/help/`. The frontend links to the documentation root and to `/help`.

## Verify

```sh
pnpm typecheck
pnpm build
pnpm exec playwright install chromium
pnpm test
```

With Google Chrome installed, skip the browser download and run `PLAYWRIGHT_CHANNEL=chrome pnpm test`. The tests start the dev server or reuse an existing instance. To test an already served static export, pass its origin in `DOCS_TEST_URL`.

## Deploy

Set `SAMA_APP_URL` to the frontend origin at build time. The production build defaults to [the SAMA Vercel preview](https://sama-finance-fe.vercel.app). Verify the selected frontend origin is allowed by the SAMA API and wallet provider before publishing. This setting only changes outbound links.

Run `pnpm build` and publish `out/` at the root of a static host. Enable directory indexes so that `/help` resolves to `/help/index.html`. No Next.js server is required.

## Content scope

The guides cover the SAMA Devnet app, its protocol and its APIs, in eight groups:

| Group | Pages |
| --- | --- |
| Getting started | Introduction, Why SAMA, Quickstart, Wallet |
| Using SAMA | Markets, Swap, Rebalance, Smart advice, Circles, Activity |
| Concepts | Matching, Rounds, Orders, Settlement, Leftovers, Assets |
| Security | Security model, Verification |
| Developers | Architecture, Local setup, API, Indexer, Program, Signing |
| Reference | Glossary, FAQ, Limits |
| Brand | Brand kit with logo downloads, colours and typography |
| Support | Get help |

Facts in the guides come from the source and the live API, not from memory. When you change behaviour in the app, the program or the API, update the matching guide in the same change. Keep these rules:

- Say Devnet, test agents and not audited wherever they apply. Never present test volume as organic demand.
- Do not state a price, return, saving or address that you did not read from a source.
- Say agent, not bot.
- Link to guides with root-relative paths ending in a slash. Link to headings of any level; the link test resolves `##` and `###` ids.

The brand files in `public/brand` are copied from the SAMA brand kit and match the app's `public/brand`. The brand colours come from the app's design tokens. Update both when the brand changes.

The API pages cover the endpoints the app uses. They make no live requests from the docs site.
