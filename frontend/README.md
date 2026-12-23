# Give Back To Gurugram: frontend

Next.js (App Router), JavaScript and JSX. No TypeScript, no CSS files.

## Start

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first `npm run dev` also downloads the photos and logos of the
old website into `public/images` (about 165 files, only once).

| Command          | What it does                           |
| ---------------- | -------------------------------------- |
| `npm run dev`    | Local site with live reload            |
| `npm run build`  | Production build                       |
| `npm run start`  | Runs the production build              |
| `npm run lint`   | Checks the code                        |
| `npm run format` | Formats every file                     |
| `npm run images` | Downloads any missing old-site picture |

## Folders

```
app/            Pages. The folder name is the address.
  (site)/       Public website: header + footer
  (auth)/       Log in and join
  (member)/     Dashboard, tasks, groups, leaderboard, profile
  city-os/      City OS
  admin/        Admin screens (add a login check before connecting data)
components/
  layout/       Header, menus, footer, side menu, global colours and sizes
  ui/           Small parts used everywhere: Button, Card, Photo, Chips...
  sections/     Larger blocks shared by several pages
  forms/        Form fields and the shared request form
  problem/ scams/ stories/ events/ news/ partners/ directory/ member/ city-os/ ...
data/           All text and numbers. Change content here, not in the pages.
  content/      Long content from the old website: articles, scams, organisations
lib/            Small helper functions
public/         Logo and images
scripts/        Image download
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

## Not connected yet

- **Forms**: with no backend, a form prepares an email to the team. Set `NEXT_PUBLIC_API_URL`
  (see `.env.example`) and every form sends `POST {url}/requests` with `{ subject, values }`.
- **Login, points, posts, RSVPs, payments**: the screens are ready and show empty states.
- **City OS**: shows reported figures only, never live ones.

Old addresses (`/post/...`, `/our-initiative/...`) lead to the new pages: `lib/oldAddresses.mjs`.
