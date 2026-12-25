# Digital Suraksha

**Professional interactive edition** — redesigned for clear guidance, accessible learning and practical cyber-safety practice.

A bilingual digital literacy and cyber-safety learning platform built with React, Vite and Supabase.

## Run locally

1. Install Node.js (the current LTS release is recommended).
2. Open this folder in VS Code or a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root, alongside `package.json`:

   ```env
   VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=YOUR-SUPABASE-PUBLISHABLE-KEY
   ```

   The project also accepts `VITE_SUPABASE_ANON_KEY` for older Supabase setups. Do not commit your `.env` file or share private credentials.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Scroll behavior

Changing lessons, opening a Scam Lab scenario, or selecting an emergency-help situation updates the current view without forcing the page back to the top. The dashboard still scrolls directly to the learning section when the Learn navigation shortcut is selected.

## Production build

```bash
npm run build
npm run preview
```

## Supabase setup

Run the SQL in `supabase/schema.sql` in the Supabase SQL Editor. The app expects its authentication, profiles, mission progress, badges and assessment tables to be configured. See the SQL and the existing project setup notes before changing database policies.

## Main features

- Email/password sign-up and sign-in
- English and Tamil interface and lesson content
- Adjustable text size
- Pre-learning assessment
- Six guided learning units with a step-by-step lesson path
- A quick decision check at the end of every lesson, with instant explanations and unlimited retries
- Unit mastery checkpoint based on lesson practice, with targeted review of missed skills
- XP rewards, visible streaks, levels, badges and saved unit progress
- A daily challenge that awards a small XP reward for showing up and practising
- Cybercrime emergency guidance
- **Scam Lab:** branching bank KYC, UPI, fake support-call and delivery-message simulations with decision feedback and safety scores
- **Daily safety check:** one rotating question per day with immediate explanations
- **Interactive Help Center:** situation-based next steps for suspicious calls, shared credentials, suspicious links, possible device access and financial loss
- A redesigned, accessible dashboard with searchable missions, progress insights and a daily safety routine
- **Message Check:** a private, three-step warning-sign checklist; responses stay in the current browser and are not transmitted
- Dashboard summaries for scam-simulation attempts and safer decisions
- Responsive navigation between Dashboard, Learn, Scam Lab, Message Check and Help Center

## Project structure

- `src/pages` — application screens
- `src/components` — shared interface components
- `src/context` — authentication and learning progress state
- `src/data` — mission, assessment, scam simulation and gamification content
- `src/i18n` — English and Tamil translations
- `src/lib/supabase.js` — Supabase client configuration
- `src/lib/practiceStorage.js` — per-user local practice, lesson-check and daily-challenge results
- `src/pages/MessageCheck.jsx` — local-only interactive suspicious-message checklist
- `supabase/schema.sql` — database schema and row-level security policies

## Interactive practice data

Scam Lab attempts, lesson-level practice answers and daily-challenge answers are stored in the current browser's `localStorage`, separated by the signed-in user's ID. They are not uploaded to Supabase and will not automatically follow the user to another browser or device. Unit completion, lesson counts, best mastery score, XP, streaks and badges continue to use Supabase. No new database columns or tables are required. The daily safety routine and Message Check selections are not uploaded to Supabase. The daily routine is saved on this device for the current date. No database migration is required for these features.

The Message Check is a guided educational checklist, not an automated scam detector. It does not inspect message contents or verify senders and links.

The scam scenarios are fictional training examples. They do not open real links, place calls, initiate payments or inspect messages on the user's device. The Help Center provides general awareness guidance; users should also follow their bank's and official authorities' instructions.
