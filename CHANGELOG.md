# Changelog

## [0.6.2] - 2026-12-24

### Changed
- Trio's description now says more information is coming soon.

## [0.6.1] - 2026-12-24

### Changed
- Port is now marked as coming soon, with no download link.

## [0.6.0] - 2026-12-24

### Added
- Port, Trio and Skill Catalog on the landing page and in `llms.txt`.

### Changed
- The tools section is now headed "Durable Tools", with new text.
- The contact heading now reads "Built with confidence."

### Fixed
- Jerky product ticker in Firefox-based browsers.
- Blurry logo in the hero and contact sections.

### Removed
- The crosshairs in the hero and contact sections.
- The Durable Testing link in the footer.

## [0.5.1] - 2026-10-07

### Changed
- The post-deploy check is now a five-request smoke test of the live site instead of a full rebuild and comparison.
- Routing tests check one page of each kind instead of every page, and the planned browser tests are dropped.

## [0.5.0] - 2026-10-07

### Added
- Claude skill downloads are counted in Databuddy as `skill_install` (needs `DATABUDDY_API_KEY`).

## [0.4.1] - 2026-10-04

### Added
- Durable Testing's build fails on em dashes and on `.md`/`.html` section mismatches.
- Tests for the guide's build output (`bun run test`): links, placeholders, JSON-LD, rules and the Claude skill.
- CI that builds, typechecks, lints and tests every pull request.
- Routing tests for the guide (clean URLs, redirects, Markdown negotiation, headers, 404s), run in CI and against the live site after each production deploy.

### Changed
- The guide overview's page cards are now a `<nav>` labelled "Pages".

## [0.4.0] - 2026-10-04

### Added
- Durable Testing at `/durable-testing`: testing fundamentals for developers and AI agents, covering the 7 testing principles, the SDLC and STLC, and the test pyramid, with hand-drawn diagrams and rules agents can follow. It is a static site built from `durable-testing/` into `public/durable-testing/` before every `dev` and `build`, and it keeps its own look and light/dark toggle, separate from the landing page.
- Agent-readable versions of the guide: every page has a Markdown twin at `/durable-testing/<page>.md`, also returned when a page is requested with `Accept: text/markdown`, plus `/durable-testing/rules.md`, `/durable-testing/llms.txt`, `/durable-testing/llms-full.txt`, and a Claude skill at `/durable-testing/skills/durable-testing/SKILL.md`.
- `robots.txt`, which allows every crawler, names the AI crawlers explicitly, and points to the guide's sitemap.
- A root `/llms.txt` describing the studio, its products, and the guide.
- A "Durable Testing" section on the landing page, between the products and Substack, with a card for each guide page and a "Read Durable Testing" button to `/durable-testing`.
- A "Durable Testing" button in the site header, before "Get in touch", linking to `/durable-testing`. It is hidden on phones, where the header has no room; the footer link and the landing section still reach the guide there.
- A "Durable Testing" link in the site footer, opposite the copyright line, so the guide is reachable from every page of the landing site.
- Databuddy analytics on the guide's pages, with the same client ID as the landing page.
- Click tracking in Databuddy on both the landing page and Durable Testing. The script now also sends named events for clicks on elements tagged with `data-track`, logs clicks on links to other sites, and reports JavaScript errors.
- `data-track` events on the landing page: `product_click` (with `product` and `badge`), `durable_testing_click`, `substack_click`, `get_in_touch_click` and `x_follow_click`, each with a `location` such as `header`, `card` or `footer`.
- `data-track` events on Durable Testing: `copy_page`, `copy_rules`, `copy_skill_install`, `view_markdown`, `open_in_claude`, `open_in_chatgpt`, `open_agent_file`, `theme_change`, `accent_change` and `home_click`.

### Changed
- The Durable Quality logo is now the supplied image (`icon.png`, white on black) everywhere, shown exactly as delivered, replacing the SVG the landing page drew in the theme's text color. Durable Testing's favicon uses the same image, replacing its redrawn `favicon.svg`.
- The landing page now uses Durable Testing's type: Geist and Geist Mono replace IBM Plex Sans and Mono, and headings (and the header wordmark) are set in bold Geist with tight tracking instead of monospace. Labels and the guide and Substack card titles stay monospace; the product ticker and product card titles are now Geist too.
- Durable Testing's header now reads "Durable Quality" instead of "Durable Testing", and links back to the landing page instead of the guide's home. Its dark theme now has the landing page's black background (`#000000`) instead of `#0e1014`.
- The "Read Durable Testing" button is centered under the guide cards, with the same spacing as "Read on Substack".
- `metadataBase` now points at `https://durableqa.xyz`, the live domain, replacing `https://durable-quality.vercel.app`, so Open Graph image URLs resolve to the live site.

### Removed
- The logo from the headers of both the landing page and Durable Testing; each header now shows only its name. The logo stays in the landing page's hero and contact sections, and as Durable Testing's favicon.
- The hero's grid-paper backdrop (and the unused `bg-blueprint` utility), so the logo image's black square no longer stands out against the grid.

## [0.3.0] - 2026-09-22

### Added
- A "Substack" section between Products and Contact, showing recent posts with excerpts and a "Read on Substack" link out to the studio's Substack.

### Changed
- The "Follow us on X" button now points at `https://x.com/DurableQA`, the studio's current handle, replacing `https://x.com/_DurableQuality`.
- The hero, products, and contact headings no longer force uppercase text.

### Removed
- The "Message the Founder" button in the contact section.

## [0.2.3] - 2026-08-08

### Changed
- The contact heading now reads "Build with confidence." in place of "Build on something solid."
- The primary contact button now reads "Follow us on X" rather than "Message us on X". It still points at the studio's X profile; the secondary "Message the Founder" button is unchanged.
- That heading now sets on one line across its section instead of wrapping. Its container lost `max-w-2xl` (which was wrapping it onto two lines at every size), and the fixed `text-3xl`/`md:text-5xl` steps became `text-[clamp(1.875rem,5vw,3.75rem)]`, so the line scales with the viewport and stops growing once `main` reaches `max-w-6xl`. Phones still get two balanced lines at the 30px floor.

### Added
- A "Notify Me" badge on the Burn product card, in the top-right header slot where OmniLens and SpecProof say "Try Now", tinted with Burn's burnt-clay accent. It is a pill rather than a real button because the whole card is already a link, so a nested interactive element would be invalid markup; clicking it follows the card to burnusage.xyz.

## [0.2.2] - 2026-08-08

### Added
- A "Try Now" badge on the OmniLens and SpecProof product cards, tinted with each product's accent color. Burn has none, since it is a macOS download rather than something you can open in the browser.

### Changed
- Enlarged the contact section logo mark from `size-10` to `size-20`, stepping up to `size-24` at `md`.
- The products heading now breaks after "Three tools." on mobile only, so the two sentences stop wrapping mid-phrase on narrow screens.

## [0.2.1] - 2026-08-08

### Fixed
- The hero logo mark now renders on mobile, centered above the headline. It was `hidden` below the `lg` breakpoint, so phones and tablets got a hero with no mark at all. It scales from `size-40` up to `size-80` and returns to the right-hand column at `lg`, leaving the desktop layout unchanged.

## [0.2.0] - 2026-08-08

### Added
- Product cards and the product ticker now show each product's real logo instead of a generic lucide icon.
- Added `CLAUDE.md` with repository guidance for AI coding agents.

### Changed
- Rewrote the hero headline and description around "quality assured software".
- The contact section now links to X for the studio and the founder, replacing the newsletter signup form.
- Product card accents: OmniLens is blue and SpecProof is green.
- The product card link arrow is now always visible in the product's accent color, rather than fading in on hover, so the cards read as clickable at rest.
- SpecProof now links to its live site rather than its GitHub repository.
- Reduced the footer to a single copyright line and shortened the page title and meta description.
- The footer copyright year now follows the current date instead of being hardcoded, and the line is no longer set in all caps.
- Rewrote the products section intro, which now spans the full section width instead of being capped at just over half of it.
- Enlarged the ticker labels to match body copy and dropped their wide letter-spacing; enlarged the footer copyright line.
- Removed em dashes from all site copy and metadata.

### Fixed
- Set `metadataBase` to the production origin. The Open Graph image is declared as a relative path, so without it Next.js resolved the tag against `http://localhost:3000` and warned on every build; `og:image` and `twitter:image` now point at the deployed URL.
- Links that open a new tab now say so to screen readers. The product cards and the two contact buttons carry a visually hidden "(opens in a new tab)" next to their label; the arrow icon that conveyed this visually stays `aria-hidden`.
- Tightened the gap between a ticker logo and its label from `gap-12` to `gap-3`. It matched the gap between products, so the row read as evenly spaced items rather than logo-and-label pairs.
- The ticker logos are marked `priority` instead of lazy-loading. They sit above the fold, so they now paint with the first frame rather than popping in after it. The product card logos below the fold stay lazy.
- Declared `color-scheme: dark` on `html`, so the browser paints a dark canvas, scrollbars, and form controls to match the dark-only palette instead of defaulting to light.
- Dropped the two font weights nothing renders (sans 600, mono 700), cutting the fonts fetched on load.
- Downscaled the three product logos from 1254px (and 512px for Burn) to 256px, which is ample for a 48px tile. Together they went from 1.56MB to 90KB. `public/icon.png` is left at full size because it is the Open Graph image.
- Refreshing the page no longer animates a slow scroll from the restored position up to the top. Removed the global `scroll-smooth` from `html`: Next.js 16 stopped neutralizing `scroll-behavior: smooth` around its own scroll handling, so it applied to page loads as well as to anchor clicks. Scrolling is now the browser default everywhere.

### Removed
- Removed the unused `accordion`, `badge`, `input`, and `separator` UI components. `separator` was the last `"use client"` file, so the repo now has no client components at all.
- Removed the reveal-on-scroll fade and the `Reveal` component. Sections rendered hidden and faded in as you scrolled, with the hero's headline, copy, and logo staggered so they visibly arrived one after another on load. Content now renders in its final state, and the site has no client components left.
- Removed the metrics, process, pull-quote, and FAQ sections from the landing page.
- Removed the header navigation, which no longer had sections to point at.
- Removed the `SectionLabel` component along with the sections that used it.

## [0.1.0] — 2026-07-13

### Added
- Built the full landing page: hero, product ticker, metrics, product cards, process steps, pull quote, FAQ, and contact/subscribe sections.
- Introduced the Durable Quality monochrome brand system with IBM Plex Sans/Mono typography and a dedicated inverted (light) section style.
- Added site header, footer, logo mark, reveal-on-scroll, and section label components.
- Added accordion, badge, card, input, and separator UI components.
- Added app and site icons.

### Changed
- Switched the site to a fixed dark theme instead of a user-toggleable light/dark theme.

### Removed
- Removed the theme provider and the `next-themes` dependency along with its dark-mode hotkey toggle.
- Removed the old placeholder favicon.
