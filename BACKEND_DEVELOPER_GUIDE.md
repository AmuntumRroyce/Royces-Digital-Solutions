# Backend developer guide

Start with README.md. Key files:

- `backend/config/business.js`: owner, emails, call hours (8 PM to 1 AM WAT), slot rules. Change business rules here only.
- `backend/services/store.js`: Firestore or in-memory store behind one API (`create`, `list`, `get`, `update`, `reserveSlot`, `releaseSlot`).
- `backend/services/mailer.js` + `backend/emails/templates.js`: sending and wording of every email.
- `backend/services/calendar.js`: slot maths and `.ics` invites. Slots 00:00 and 00:30 belong to the previous evening and start after midnight.
- `backend/middleware/authMiddleware.js`: verifies the Firebase ID token and the `admin: true` claim on `/api/admin/*`.

Rules to keep: all writes go through the API (never from the browser); validate and trim every input in a model or controller; never let clients set `status`; escape user text in email HTML (`utils.escapeHtml`); email failures must never fail the request.

Known limits: the rate limiter (`express-rate-limit`) is per server instance, which is fine for this traffic but not a strict global limit on Vercel. Reminder emails before calls are not implemented (would need a scheduled job, e.g. Vercel Cron).
