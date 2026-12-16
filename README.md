# Beardoo — Client

Beardoo is a full-stack barbershop/salon appointment booking platform. The client is a responsive Next.js web app where customers browse services, book appointments, pay online with Stripe, and manage their bookings, while admins manage services, users, appointments, and transactions from a dashboard.

- **Live website:** https://beardoo.vercel.app
- **Client repository:** https://github.com/sazzad321s/beardoo
- **Server repository:** https://github.com/sazzad321s/beardoo-server

## Important Features

- Email/password and Google sign-in, powered by Better Auth
- Role-based dashboards for **customers** and **admins**
- Account blocking support that prevents blocked users from signing in
- JWT-secured API calls — the client issues short-lived tokens for the API and attaches them to every request
- Service browsing with keyword search, category filter, and price sorting
- Service details with available time-slot selection and double-booking prevention
- Online payment with Stripe Checkout for confirmed, unpaid appointments
- Customer dashboard: overview stats, my appointments, cancel/delete requests, and profile editing
- Admin dashboard: overview stats, manage services (create/update/delete), manage users (block/unblock), manage appointments (confirm/cancel), and transaction history with total collected amount
- Image uploads for services and profile pictures (via ImgBB)
- Responsive UI with light/dark theme support

## Technology Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI:** React 19, TypeScript, Tailwind CSS v4, shadcn/ui + Base UI, Lucide icons
- **Authentication:** Better Auth (email/password + Google OAuth) with the MongoDB adapter
- **Database:** MongoDB
- **Payments:** Stripe (`@stripe/stripe-js` + server-side Stripe API)
- **JWT:** `jose` (HS256)
- **Other:** `react-day-picker`, `recharts`, `next-themes`, `date-fns`

## Installation Instructions

1. Clone the repository:

   ```bash
   git clone https://github.com/sazzad321s/beardoo.git
   cd beardoo
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and fill in the required environment variables (see below).

4. Make sure the [Beardoo server](https://github.com/sazzad321s/beardoo-server) is installed and running (see its README).

## How to Run the Project Locally

```bash
cd beardoo
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

Available scripts:

| Command             | Description                      |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the development server     |
| `npm run build`     | Create a production build        |
| `npm start`         | Run the production build         |
| `npm run lint`      | Run ESLint                       |
| `npm run typecheck` | Run the TypeScript type checker  |
| `npm run format`    | Format files with Prettier       |

For local development, point the client at your local API server:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

> Both the client and the server must use the **same** `JWT_SECRET`.

## Required Environment Variables

Add these names to `.env` — never commit actual secret values.

| Variable                             | Purpose                                             |
| ------------------------------------ | --------------------------------------------------- |
| `BETTER_AUTH_SECRET`                 | Secret used by Better Auth                          |
| `BETTER_AUTH_URL`                    | Base URL of the app (e.g. `http://localhost:3000`)  |
| `BETTER_AUTH_DB_URI`                 | MongoDB connection string used by Better Auth       |
| `GOOGLE_CLIENT_ID`                   | Google OAuth client ID                              |
| `GOOGLE_CLIENT_SECRET`               | Google OAuth client secret                          |
| `IMGBB_API_KEY`                      | ImgBB API key used for image uploads                |
| `NEXT_PUBLIC_API_BASE_URL`           | Base URL of the Beardoo server API                  |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key                              |
| `STRIPE_SECRET_KEY`                  | Stripe secret key                                   |
| `JWT_SECRET`                         | Secret used to sign JWTs (must match the server)    |

## Live Website Link

https://beardoo.vercel.app

## Client and Server Repository Links

- **Client:** https://github.com/sazzad321s/beardoo
- **Server:** https://github.com/sazzad321s/beardoo-server
