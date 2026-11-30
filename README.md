# StudioSpace

StudioSpace helps creators discover and book inspiring spaces for photography, film, podcasts, music, workshops, and other creative work.

**Live website:** [studio-space-frontend-seven.vercel.app](https://studio-space-frontend-seven.vercel.app/)

## Features

- Browse creative studios and view featured spaces.
- Filter studios by category, including photo studios, film stages, podcast lounges, music suites, and workshops.
- View studio details, photos, hourly rates, and availability.
- Submit booking requests and review bookings from your account.
- Create and manage studio listings as a host.
- Sign in with email and password or Google, with light and dark themes available.

## Tech stack

- **Framework:** Next.js App Router
- **UI:** React, TypeScript, Tailwind CSS, and shadcn/ui components
- **Authentication:** Better Auth with Google sign-in support
- **Data and API:** MongoDB for authentication persistence; a separate StudioSpace API for studios and bookings
- **Icons and carousel:** Lucide React and Embla Carousel

## Run locally

### Prerequisites

- Node.js and npm
- A running StudioSpace backend API
- MongoDB for authentication data
- Google OAuth credentials if you want to use Google sign-in

### Setup

1. Clone the repository and change into the project directory:

   ```bash
   git clone <repository-url>
   cd studio-space-frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the project root and set the following values:

   ```env
   NEXT_PUBLIC_API_BASE_URL=<backend-api-url>
   BETTER_AUTH_URL=http://localhost:3000
   MONGODB_URI=<mongodb-connection-string>
   GOOGLE_CLIENT_ID=<google-oauth-client-id>
   GOOGLE_CLIENT_SECRET=<google-oauth-client-secret>
   ```

   Set `NEXT_PUBLIC_API_BASE_URL` to the base URL of your running backend. Google OAuth values are needed only if you want to enable Google sign-in. Keep credentials private and do not commit `.env.local`.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Visit [http://localhost:3000](http://localhost:3000).

## Available scripts

- `npm run dev` — start the local development server.
- `npm run build` — create a production build.
- `npm start` — serve the production build.
- `npm run lint` — run ESLint.
