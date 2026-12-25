# NyayTrack
AI-Powered Court Case Tracking and Legal Communication Platform NyayTrack is an intelligent web-based platform designed to help Indian citizens easily track court cases, receive automated hearing reminders and understand complex legal proceedings.

> **Hackathon prototype in active development**  
> A clearer way for people in India to follow court cases, hearing dates, and reminders.

NyayTrack is a React web app concept for making case tracking easier to understand. It brings case details, hearing history, and reminder management into one place, with separate dashboard experiences for citizens and lawyers.

The project is **not finished**. The current build is a working foundation for authentication and user-owned case data. Some product flows, external integrations, and production safeguards are still planned.

## The problem

Court information can be difficult to follow: dates move, case status can be hard to interpret, and important updates are easy to miss. NyayTrack aims to give users one simple place to check their case information and upcoming hearings.

## What you can try today

- Create an account as a citizen or lawyer, or sign in to an existing account.
- View a role-specific dashboard backed by Supabase data.
- Search cases and filter by status.
- Add a case and optionally add its next hearing and an in-app reminder.
- View a case’s hearing history, edit its status and notes, and add hearings.
- Add reminders, mark them sent or unsent, and preview an on-screen test reminder.
- Load three sample Indian court cases, with related hearings and reminders, into an empty dashboard.

## Current scope and limitations

This is a hackathon prototype, not a production legal service. In particular:

- Reminder creation and the **Send Test Reminder** interaction are in-app only. There is no SMS, WhatsApp, email, push notification, or scheduled delivery integration yet.
- Case information is entered by the user or created by the demo data button. NyayTrack does not connect to eCourts or verify official case records.
- The case form stores the case number and user-entered details; it does not look up a case from a CNR number.
- Lawyer and citizen dashboards currently use the same owner-scoped case data model. Client sharing, lawyer-client relationships, and shared access workflows are not implemented.
- Plain-language or AI-generated case summaries shown in the original design are not generated from official court records.
- The app has basic loading and error states, but needs broader validation, accessibility review, and production security and operational review before real-world use.

## Tech stack

- React 19 and Vite
- React Router
- Tailwind CSS 4
- Supabase Auth and Postgres, accessed with `@supabase/supabase-js`
- Vercel rewrite configuration for client-side routes

## Run locally

### Requirements

- Node.js and npm
- A Supabase project with the required tables and Row Level Security policies configured

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root with your Supabase project URL and publishable key:

   ```dotenv
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
   ```

   Use the publishable/anon client key intended for browser apps. Do not put a Supabase service role key in this file.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite. Register a user, then add a case or use **Load Sample Demo Cases** from an empty dashboard.

### Available commands

```bash
npm run dev       # Start Vite development server
npm run build     # Create a production build in dist/
npm run preview   # Preview the production build locally
```

## Supabase data model

The app expects these tables in the `public` schema:

| Table | Main purpose | Fields used by the app |
| --- | --- | --- |
| `profiles` | User profile and role | `id`, `full_name`, `role`, `phone`, `bar_license_no` |
| `cases` | User-owned case records | `id`, `owner_id`, `case_number`, `title`, `court_name`, `case_type`, `status`, `filing_date`, `lawyer_name`, `notes` |
| `hearings` | Hearings associated with cases | `id`, `case_id`, `owner_id`, `hearing_date`, `courtroom`, `purpose`, `outcome_notes`, `status` |
| `reminders` | User-owned reminders | `id`, `case_id`, `hearing_id`, `owner_id`, `title`, `remind_at`, `channel`, `is_sent` |

Row Level Security should restrict each signed-in user to their own rows. The client queries and writes include the signed-in user’s `owner_id` where appropriate, but database RLS policies remain the security boundary. Configure the relationships needed to select reminder case and hearing details.

## App routes

| Route | Purpose | Access |
| --- | --- | --- |
| `/` | Landing page | Public |
| `/auth` | Login and registration | Public |
| `/citizen/dashboard` | Citizen dashboard | Signed in |
| `/lawyer/dashboard` | Lawyer dashboard | Signed in |
| `/cases/new` | Add a case | Signed in |
| `/cases/:id` | Case details and hearings | Signed in; own rows are enforced by RLS |
| `/reminders` | Reminder management | Signed in |

## Project structure

```text
src/
├── components/       # Shared UI, navigation, cards, and dashboard layout
├── context/          # Authentication and profile state
├── data/             # Legacy design/demo data
├── lib/              # Supabase client setup
├── pages/             # Landing, auth, dashboard, case, and reminder screens
├── App.jsx            # Routes and private-route guard
└── main.jsx           # React entry point and providers
```

## Next steps

- Add automated tests for authentication, route protection, and database flows.
- Add robust validation and recovery for partial multi-table writes.
- Implement real reminder delivery and scheduling, with user preferences and delivery status.
- Define lawyer-client relationships and permissioned case sharing.
- Integrate an approved source for official case data, if available, and show provenance and update times.
- Improve accessibility, mobile workflow review, and error reporting.
- Split the production bundle to address the current Vite chunk-size warning.

## Contributing

This project is still taking shape. Open an issue or pull request with a focused change, include steps to reproduce or review it, and avoid adding real personal or legal case information to demo data.

## License

No license has been added yet. All rights are reserved unless the project owner adds a license.
