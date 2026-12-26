# Give Back To Gurugram: frontend

Next.js (App Router), JavaScript and JSX. No TypeScript, no CSS files.

## Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

| Command          | What it does                |
| ---------------- | --------------------------- |
| `npm run dev`    | Local site with live reload |
| `npm run build`  | Production build            |
| `npm run start`  | Runs the production build   |
| `npm run lint`   | Checks the code             |
| `npm run format` | Formats every file          |

## Folders

```
app/            Pages. The folder name is the address.
  (site)/       Public website: header + footer
  (auth)/       Log in, join, passwords, email links
  (member)/     Dashboard, tasks, groups, leaderboard, profile
  city-os/      City OS
  [panel]/      Admin panel, at the address in ADMIN_PATH (backend/.env)
components/
  layout/       Header, menus, footer, side menu, global colours and sizes
  ui/           Small parts used everywhere: Button, Card, Photo, Chips...
  sections/     Larger blocks shared by several pages
  forms/        Form fields and the shared request form
  problem/ scams/ stories/ events/ news/ partners/ directory/ member/ city-os/ ...
data/           The first version of the editable content (pages.js: texts of the pages)
  content/      Long content from the old website: articles, scams, organisations
lib/            Small helper functions
public/         Logo and images
```

## CSS

Each component keeps its CSS in the same file:

```jsx
import Style from '@/components/ui/Style';

const css = `
.my-box{padding:24px;background:var(--mint)}
`;

export default function MyBox() {
  return (
    <div className="my-box">
      <Style id="my-box" css={css} />
    </div>
  );
}
```

`Style` adds it to the page once. Start class names with the component name so they never clash.
Page width lives in `GlobalStyle.jsx`: `--page-width` (1400px) and `--side-space` (32px, 20px on
phones). Use the `container` class or these two values so every page lines up.

In a page file, add `layer="page"`. Colours and sizes are in `components/layout/GlobalStyle.jsx`.

## Backend

The backend is in `../backend`. Copy `.env.example` to `.env.local` and set `API_URL`, for example
`http://localhost:5001`. The browser only talks to `/api` on this website and Next passes it on.

- `lib/content.js`: pages read news, events, stories, directory, tasks and City OS here. The admin
  panel changes them. While the backend is off, the files in `data/` are used.
- `lib/api.js`: calls from the browser. `lib/useApi.js`: the same for components that show data.
- `components/member/`: login state, dashboard, proof, groups. `components/admin/`: admin panel.
- Without `API_URL` the website still works: forms prepare an email and accounts say they are not
  open yet.

`API_URL` is read when the website is built, so build it again after changing it.

Old addresses (`/post/...`, `/our-initiative/...`) lead to the new pages: `lib/oldAddresses.mjs`.
