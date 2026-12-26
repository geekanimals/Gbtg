# Give Back To Gurugram: backend

Express 5 and MongoDB. JavaScript only. It is an API; the website and the admin panel are in
`../frontend`, and Next passes everything under `/api` on to this server.

## Start on your computer

You need Node 20.12 or newer and a MongoDB database: a free one from MongoDB Atlas, or one on
your own computer.

```bash
npm install
cp .env.example .env      # then fill in the required lines
npm run dev               # http://localhost:5001/api/health
```

Then start the frontend with `API_URL=http://localhost:5001` in `frontend/.env.local`, and open
the address you chose in `ADMIN_PATH`.

| Command                 | What it does                                                                     |
| ----------------------- | -------------------------------------------------------------------------------- |
| `npm run dev`           | Server that restarts when a file or `.env` changes                               |
| `npm start`             | Server for the live website                                                      |
| `npm run mail -- a@b.c` | Sends one test email, to check the `SMTP_*` lines                                |
| `npm run seed`          | Adds the first content without starting the server (`dev` and `start` do it too) |
| `npm test`              | All tests, on a separate database that is removed afterwards                     |
| `npm run lint`          | Checks the code                                                                  |

Tests use `mongodb://127.0.0.1:27017`, or the server in `TEST_MONGODB_URI`.

## .env

Everything is set in `.env`; `.env.example` explains each line. The server checks it at the start
and says which line is wrong.

| Lines                        | Needed    | Without them                              |
| ---------------------------- | --------- | ----------------------------------------- |
| `MONGODB_URI`                | yes       | The server does not start                 |
| `ADMIN_ID`, `ADMIN_PASSWORD` | yes       | The server does not start                 |
| `JWT_SECRET`                 | yes       | The server does not start                 |
| `FRONTEND_URL`               | yes       | The server does not start                 |
| `SMTP_*`, `MAIL_*`           | when live | Nothing is emailed. Forms are still saved |
| `CF_ACCOUNT_ID`, `R2_*`      | when live | Photos are kept in `uploads/`             |
| `GOOGLE_*`                   | no        | No button "Continue with Google"          |

`ADMIN_PATH` is the panel's address, for example `ADMIN_PATH=my-secret-door`. It is
written only here; the website asks the backend. At `/admin` there is nothing.

Changing the admin ID or password logs out every admin session. Restart the server after a change.

## Folders

```
src/
  server.js      Starts the server
  app.js         Puts security, routes and errors together
  config/        .env check, database, fixed lists (problems, roles, badges)
  routes/        Addresses, and who may use them
  controllers/   What each address does
  services/      Shared work: login sessions, email, files, photos, points, proofs
  models/        What is stored in MongoDB
  content/       Everything the team can edit. One field here = check + storage + input in admin
                 pages.js: texts of the pages. resources.js: news, events, City OS and so on
  validators/    Checks for forms and accounts
  middleware/    Login, limits, uploads, errors
scripts/         seed.js and the content it adds
tests/           npm test
```

To add a field to events, articles and so on, add one line in `src/content/resources.js` or `pages.js`. The
admin panel shows it by itself.

## Who may do what

| Role    | May do                                                          |
| ------- | --------------------------------------------------------------- |
| Visitor | Read, send forms, save a place at an event, join the newsletter |
| Member  | Post proof, write in groups, own profile                        |
| Editor  | Also: content, task checks, group posts and comments, ideas     |
| Admin   | Also: requests, members, RSVPs, newsletter, settings, history   |

The first admin is the ID and password in `.env`. That admin can make members editors or admins.

## Addresses

| Address                               | What it is for                                      |
| ------------------------------------- | --------------------------------------------------- |
| `GET /api/health`                     | Is the server and database up                       |
| `GET /api/content/:list` and `/:slug` | Published content                                   |
| `POST /api/requests`                  | Every form: `{ type, values }`                      |
| `POST /api/newsletter`                | Join; `/confirm` and `/unsubscribe` use the link    |
| `POST /api/events/:slug/rsvp`         | Save a place; `GET .../seats` shows what is left    |
| `GET /api/leaderboard?period=month`   | `week`, `month` or `all`                            |
| `GET /api/settings`, `/api/stats`     | City score, badges, counts                          |
| `GET /api/files/:name`                | Website photos and PDFs uploaded in the admin panel |
| `/api/auth/...`                       | Sign up, log in, confirm email, new password        |
| `/api/me/...`                         | Own profile, organisation, proofs, ideas, events    |
| `/api/auth/google`                    | Login with Google                                   |
| `/api/groups/...`                     | Join, posts with a photo or PDF, comments, members  |
| `/api/ideas`                          | Campaigns and solutions of members, and support     |
| `/api/admin/...`                      | The admin panel                                     |

## How points work

A proof waits until someone in the team approves it. Only then one line is added to the points
list, and one proof can never give points twice. Sending an approved proof back takes the points
away. Totals and the leaderboard are counted from this list. Nobody can approve their own proof
with a member login.

## Logging in

Signing up by email: the form, then a 6-digit code by email, and only after the right code the
account is made. The code works for 10 minutes and five tries; five emails an hour go to one
address. After that members log in with their email and password.

Members use email and password, or Google. Both lead to the same account when the email is the same.
If someone signed up with an address but never confirmed it, and its real owner comes with Google,
the old password stops working. To switch Google on:

1. Open https://console.cloud.google.com/apis/credentials and create an OAuth client ID of the
   type "Web application".
2. Add the redirect address `http://localhost:3000/api/auth/google/callback`, and the same with the
   live website's address.
3. Put the two values in `.env` as `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`, and restart.

## What waits for the team

| Who writes                    | Where to check it  | After that                          |
| ----------------------------- | ------------------ | ----------------------------------- |
| Proof for a task              | Task checks        | Points                              |
| Group post, comment           | Group posts        | Seen by everyone                    |
| Campaign, solution            | Ideas              | Its own page under `/ideas`         |
| Blog                          | Ideas              | An article in City News             |
| "I speak for an organisation" | Members, To verify | The name is shown beside the member |

Comments can also be shown at once: Settings, Groups.

The Action Ledger (Content, Action Ledger) is filled by hand. The page adds up the entries.

## Guides and local businesses

- Content, Guides: the pages `/volunteer`, `/benefits`, `/give-back-to-get-more`, `/visit`,
  `/anthem`, `/gurus` and `/your-city`, and the amounts and questions on `/donate`.
- Content, Local businesses: a business applies on `/businesses`, the application is in Requests, and
  the team adds the listing. A paid place at the top is shown as "Promoted".
- Members show the card in their dashboard to get an offer.

## Newsletter

1. Someone leaves their email. With `SMTP_*` set they get an email with a button, and are on the list
   after pressing it. This way nobody can sign up somebody else. Without `SMTP_*` they are on the
   list at once.
2. The team writes an issue: Content, Newsletter issues. It has three parts: what happened this
   month, who stepped up and what changed. "Show on the website" puts it under `/newsletters`.
3. In Newsletter, send a test first, then send it to all readers. An issue goes to each reader only
   once, also when the server restarts in between. `MAIL_PAUSE_MS` sets the speed.
4. Every email has a link to leave the list.

## Going live

1. Put this folder on a server that keeps running (Render, Railway or a VPS) with `npm start`.
2. Set the lines of `.env` there, with `NODE_ENV=production` and `FRONTEND_URL` as the live address.
3. Set `TRUST_PROXY` as `.env.example` explains.
4. Fill in `SMTP_*`, `CF_ACCOUNT_ID` and `R2_*`. Without them, photos on most hosts are lost at each new deploy.
5. In the frontend's settings, set `API_URL` to this server's address and deploy it again.

## Not built yet

Online payment. The donation form saves a pledge and the team writes back.
