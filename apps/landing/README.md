# NorChain website

The site at norchain.org. Next.js, plain CSS in `app/globals.css`.

```bash
npm install                                  # from the repository root
npm run dev --workspace=@norchain/landing    # http://localhost:3010
```

## Content rules

Facts, links and product statuses live in `lib/site.ts`.

- Only publish a number if the page reads it live, or you can link to its source.
- If live data is missing, say so. Never fall back to a default value.
- Certifications, partners and customers need written confirmation first.

## Settings

| Variable | Default |
| --- | --- |
| `NEXT_PUBLIC_RPC_URL` | `https://rpc.norchain.org` |
| `NEXT_PUBLIC_API_URL` | `https://api.norchain.org/api/v1` |
| `NEXT_PUBLIC_CHAIN_ID` | `65001` |
| `NEXT_PUBLIC_EXPLORER_URL` | `https://explorer.norchain.org` |
| `NEXT_PUBLIC_DOCS_URL` | `https://docs.norchain.org` |
| `NEXT_PUBLIC_BRIDGE_ENABLED` | unset (bridge paused) |

The newsletter form posts to `/newsletter/subscribe` on the API. Values are read at build time.

The bridge moves real funds on BNB Smart Chain. Only enable it when the NorChain side is reachable and tested.

Photos in `public/photos` are from Unsplash, under the [Unsplash License](https://unsplash.com/license):

- `aurora.webp`: [Sami Matias Breilin](https://unsplash.com/photos/aurora-borealis-t6xpHxXxC90)
- `fjord-aurora.webp`: [Sami Matias Breilin](https://unsplash.com/photos/a-green-and-purple-aurora-over-a-mountain-range-JiqalEW6Ml0)
- `village.webp`: [Keith Häsler](https://unsplash.com/photos/snowy-village-nestled-by-a-calm-sea-and-mountains-esZ4Ua4XwI4)

Deployment: see `DEPLOYMENT.md`.
