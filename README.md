# David Abadi, data analyst

Portfolio site, live at [davidabadi.vercel.app](https://davidabadi.vercel.app).

Three case studies rebuilt from real dashboards as interactive charts:

| Case study | Original tool |
| --- | --- |
| Milk facing share across 605 outlets | Power BI |
| Loacker and Ritter Sport promo sell-out | Excel |
| Customer ranking for an online retailer | Power BI |

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:9002.

## Edit it

- Copy, figures and links: `src/lib/data.ts`. Percentages are calculated from the figures there.
- Original dashboard images: `public/image`
- Styles: `src/app/globals.css`

Built with Next.js and Motion, deployed on Vercel from `main`.
