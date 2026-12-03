# SO-101 build log

The website for my SO-101 robot arm project: building a leader + follower arm pair,
recording 50 demonstrations of putting a toy van in a box, training an ACT policy with
LeRobot, and writing robot brains by hand that get graded in a MuJoCo simulation.

## Editing

- **Words and numbers:** `app/content.ts`. Both pages read from here. Each update's `status`
  (`done`, `in-progress`, `next`) drives the stamps on the site.
- **Front page** (short list of updates, newest first): `app/page.tsx`.
- **The log** (every update as an article, newest first): `app/log/page.tsx`.
- **Shared banner, header, footer, stamps:** `components/site.tsx`.
- **Colors and fonts:** `app/globals.css` and `app/layout.tsx`.
- **Videos and photos:** `public/media/`. Keep clips short, muted, H.264 `.mp4`, a few MB at most.

## Run it locally

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

Pushing to `main` deploys the site on Vercel.
