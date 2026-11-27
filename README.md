# Royce Digital Solutions

Website and backend for **Royce Digital Solutions**, owned by **Amuntum Royce Afegnui** (Bamenda, Cameroon).

- **Frontend:** React + Vite + Tailwind (`src/`)
- **Backend:** Node.js + Express + Firebase (`backend/`), also deployable on Vercel (`api/index.js`)
- **Data:** Firestore (`leads`, `bookings`, `reviews`). Browsers never write to the database directly; everything goes through the API.

## What the site does
| Feature | How it works |
|---|---|
| Project request form | Saved to Firestore. Client gets a confirmation email. Company gets an alert. |
| Free call booking | Any day, **8:00 PM to 1:00 AM Cameroon time**, 30-minute slots, up to 30 days ahead. Taken slots can't be double-booked. Client AND company get an email with a calendar invite (.ics). |
| Reviews | Visitors submit; the owner is emailed; reviews appear on the site only after approval in the admin dashboard. |
| Admin dashboard (`Footer > Agency Admin Portal`) | Firebase login. See leads, change their status, manage booked calls (cancel/done emails the client), approve reviews. |
| Pricing | FCFA prices, pay in stages, Mobile Money. Edit numbers in `src/pages/PricingPage.jsx`. |

### Emails sent automatically
Lead received (client) · New lead (company) · Call booked (client + company, with calendar invite) · Call cancelled (client) · Call completed/thank-you (client) · Review thank-you (reviewer) · New review to approve (owner) · Review published (reviewer). All wording is in `backend/emails/templates.js`.

Recipients: bookings and leads go to `amuntumroyce@gmail.com`; review alerts go to `amuntmroyce@gmail.com`. Change them in `.env` (`COMPANY_EMAIL`, `REVIEWS_EMAIL`).

## Run on your computer
Needs [Node.js 20+](https://nodejs.org).
```bash
npm install
copy .env.example .env      # Mac/Linux: cp .env.example .env
npm run dev:all             # site: http://localhost:3000   API: http://localhost:5000
```
With no keys filled in, the app runs in **dev mode**: data is kept in memory and emails are printed in the terminal, so you can test every feature immediately. Check `http://localhost:5000/api/health` to see the current mode.

## Go live: 4 setup steps

### 1. Firebase (database + admin login)
1. https://console.firebase.google.com > create a project.
2. **Build > Firestore Database** > Create (production mode). **Build > Authentication** > enable **Email/Password**, then add yourself as a user.
3. **Project settings > Your apps > Web app** (`</>`): copy the config into the `VITE_FIREBASE_*` variables.
4. **Project settings > Service accounts > Generate new private key**: copy `project_id`, `client_email`, `private_key` into `FIREBASE_*`.
5. Publish `firestore.rules` (Firestore > Rules).
6. Make yourself admin: `npm run set-admin -- your-login-email@gmail.com`, then sign out and in again.

### 2. Set up Gmail sending
1. Sign in to the Gmail account that will send emails (`amuntumroyce@gmail.com`).
2. Turn on **2-Step Verification**: https://myaccount.google.com/security
3. Create an **App Password**: https://myaccount.google.com/apppasswords (name it "Royce website"). Copy the 16 characters.
4. Put them in `.env`: `GMAIL_USER=amuntumroyce@gmail.com` and `GMAIL_APP_PASSWORD=xxxxxxxxxxxxxxxx`.
5. Test: `npm run test:email` (sends a real test to both company addresses).

Gmail allows roughly 500 emails per day, which is plenty for this site.

### 3. Deploy on Vercel
1. Push the project to GitHub (never commit `.env`).
2. https://vercel.com > **Add New > Project** > import the repo. Vercel detects `vercel.json` automatically.
3. **Settings > Environment Variables**: add every variable from `.env.example` (set `NODE_ENV=production`; paste `FIREBASE_PRIVATE_KEY` exactly as in the JSON, with the `\n` characters).
4. Deploy. Add your domain, and add it to **Firebase Authentication > Settings > Authorized domains**.

**Verify the live site (do this before sharing the link):**
1. Open `https://YOUR-SITE/api/health`. It should say `"database":"firestore"` and `"email":"gmail"`. If it says memory or console, an environment variable is missing; add it and **redeploy** (changes only apply after a redeploy).
2. Sign in to the Admin Dashboard and click **Send test email**. It sends from the live server and shows success or the exact error for each address. Check the inbox AND spam.
3. Book a test call with your own personal email and confirm both you and the company inbox receive it.

In production the API refuses to run without Firebase credentials (so bookings can never be lost to the dev-mode memory store).

### 4. Replace sample content
- `src/pages/PortfolioPage.jsx` and the Home page "Sample Projects" are clearly marked **sample concepts**. Replace them with your real projects when you have them.
- Add your WhatsApp number as `VITE_WHATSAPP_NUMBER` to show a "Chat on WhatsApp" button on the Contact page.
- Blog articles in `src/pages/BlogPage.jsx` are placeholder text.

## API reference
Public: `POST /api/leads` · `GET /api/bookings/availability?date=YYYY-MM-DD` · `POST /api/bookings` · `GET /api/reviews` · `POST /api/reviews` · `GET /api/health`
Admin (Bearer Firebase token with `admin: true`): `GET /api/admin/stats` · `GET|PATCH /api/admin/leads(/:id)` · `GET|PATCH /api/admin/bookings(/:id)` · `GET|PATCH /api/admin/reviews(/:id)`

## Project map
```
src/            React app (pages, components, services/api.js, config/site.js)
backend/        Express API (routes, controllers, services/mailer, emails/templates, config/business.js)
api/index.js    Vercel serverless entry for the backend
firestore.rules Database security rules
vercel.json     Vercel build + routing
```
