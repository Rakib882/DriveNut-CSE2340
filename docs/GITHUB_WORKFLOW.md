# DriveNut GitHub Collaboration Workflow

Repository owner: Rakib882
Repository: https://github.com/Rakib882/DriveNut-CSE2340

## Team branches
- `main` — stable integrated application; merge reviewed pull requests here.
- `feature/dashboard-integration` — Ishfaque Choedhury Abid: dashboard, weather API and integration.
- `feature/driver-feed` — Iftekhar Hasan Chowdhury: Driver Community Feed.
- `feature/driver-network` — J.M Jayed: Driver Network & Profiles.
- `feature/discussions` — Rakib Mahmud: Community Discussion & Updates.

## Rules
1. Each member clones this repository and checks out only their assigned feature branch.
2. Pull the latest changes before starting work.
3. Commit small, meaningful changes with descriptive messages.
4. Push only to your assigned feature branch.
5. Open a Pull Request from your feature branch into `main`.
6. Request a review; resolve conflicts and test before merging.
7. Never commit `.env`, Firebase service-account files, API secrets or personal credentials.

## Local setup
After the project scaffold is added, install dependencies with `npm install` and start the Vite dev server with `npm run dev`. The team should agree on the required environment variable names in a committed `.env.example` file; keep actual values in an untracked `.env.local`.

## Shared integration contract
Agree before implementing cross-module features on:
- React Router paths and navigation labels.
- Firebase initialization and authenticated-user access.
- Firestore collection names and document fields.
- Shared user/profile identifiers.
- Component export names and shared UI conventions.
