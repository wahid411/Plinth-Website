# Plinth: SaaS landing page

A long-form, 15-section SaaS landing page for a fictional product, **Plinth** (revenue operations for subscription businesses: invoicing, collections, reconciliation and cash forecasting).

Built with Next.js (App Router), React, TypeScript, Tailwind CSS 3, Framer Motion and Lucide icons. No other runtime dependencies.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also runs ESLint)
npm run typecheck
```

Requires Node 18.18 or newer.

## Placeholder content

Plinth is invented. Customer names, quotes, ratings, statistics, security claims, integration names and prices are placeholders written for this template. Replace them with real, verifiable information before publishing.

- All copy lives in `lib/content.ts`.
- All sample data behind the dashboards and charts lives in `lib/mock-data.ts`.
- CTA destinations (trial, demo, log in) are in `links` at the top of `lib/content.ts`. They point at on-page anchors until you wire them to your real sign-up, booking and login URLs.
- Customer logos are generic wordmarks and integration tiles are monograms. Swap in the real logos you have permission to use.

## Design decisions

| Area | Decision |
| --- | --- |
| Palette | White, off-white `wash`, light grey `line`, charcoal `ink`, and one accent: a deep green `#0E7C61`. Defined in `tailwind.config.ts`. |
| Accent use | Positive data, selection, small marks and checkmarks. Primary buttons stay charcoal. |
| Type | One family, Instrument Sans, with tight tracking at display sizes and tabular numerals wherever numbers line up. |
| Radius | 14px for containers (`rounded-card`), 8px for controls (`rounded-control`), full for pills. |
| Depth | Hairline borders only. No shadows, no gradients. Hover lift is a 4px translate plus a darker border. |
| Layout | Left-aligned headings. Section titles sit beside their description on large screens, and the hero follows the same pattern. |
| Motion | One long moment (the hero chart draws in), short single-pass reveals elsewhere, and motion that answers a click (tabs, toggles, accordion). Everything respects reduced-motion through `MotionConfig`. |

### Charts

Charts are hand-built SVG/HTML (no chart library). They draw in real pixels so axis text stays the same size on every screen, use one hue, and each has a hover tooltip plus a screen-reader table.

## Structure

```
app/                 layout, page, global styles
components/
  ui/                Button, Badge, Reveal, CountUp, SegmentedControl, Section, SectionHeading, Logo
  charts/            AreaChart, BarChart, Sparkline, RingGauge
  previews/          product mockups: dashboard, collections, forecast, reconciliation,
                     reports, AI agent, workflow, ask, audit
  sections/          the 15 page sections, one file each
hooks/               useElementWidth, useActiveSection
lib/                 content, mock data, formatting helpers
```

## Page sections

Navbar, Hero, Trusted by, Features (bento grid), Product showcase (tabbed), How it works, Advanced features (alternating rows), Solutions, Integrations, Performance, Testimonials, Pricing (monthly/yearly toggle and comparison table), FAQ (accordion), Final CTA, Footer.

## Interactive details

- Hero dashboard: the date range switch redraws the chart, and hovering or dragging across it shows values.
- Product showcase: arrow keys, Home and End move between tabs.
- Forecast preview: scenario switch re-scales the forecast and its range.
- Ask Plinth preview: example questions switch the answer.
- Pricing: the toggle animates the price and the billed-yearly total.
- Navbar: tightens and gains a border on scroll, highlights the section in view, and opens a mobile menu that closes on Escape.

## Accessibility

Semantic landmarks, one `h1`, labelled sections, a skip link, visible focus rings, keyboard-operable tabs and accordion with ARIA state, text alternatives for charts, and decorative mockups hidden from assistive tech.

## Notes

- Fonts load through `next/font/google`, so the first build needs network access.
- Social links in the footer point to `#top`. Replace them with your profiles.
