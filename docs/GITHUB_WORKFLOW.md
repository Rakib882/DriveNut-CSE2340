# DriveNut GitHub Collaboration Workflow

Repository owner: Rakib882
Repository: https://github.com/Rakib882/DriveNut-CSE2340

## Proposal-aligned responsibilities
- Iftekhar Hasan Chowdhury (`iftekharshaim`) — Driver Community Feed: create, edit and delete posts; like and comment; share driving experiences; view posts; share text and images.
- J.M Jayed — Driver Network & Profiles: registration/login; create and manage profiles; edit profile information; discover drivers; follow/connect; view profiles.
- Rakib Mahmud (`Rakib882`) — Community Discussion & Updates: ask and answer questions; participate in discussions; share driving information; publish updates; filter by category.
- Ishfaque Choedhury Abid — Dashboard, API Integration & Application Integration: dashboard; recent activity; Open-Meteo weather; community statistics; preferences; module integration; testing/debugging.

## Branches
- `main` — stable integrated application.
- `feature/driver-feed` — Driver Community Feed.
- `feature/driver-network` — Driver Network & Profiles.
- `feature/community-discussions` — Community Discussion & Updates (current implementation PR).
- `feature/dashboard-integration` — Dashboard and integration.

## Workflow
1. Each member clones the repository and works on their assigned feature branch.
2. Pull the latest `main` before beginning work.
3. Commit small, meaningful changes.
4. Push only to the assigned feature branch.
5. Open a Pull Request targeting `main`.
6. Review, test and resolve conflicts before merging.
7. Never commit `.env`, Firebase service-account files, API secrets or personal credentials.

## Technology
HTML5, CSS3, JavaScript ES6+, React with Vite, Tailwind CSS, ShadCN/UI, React Router, Firebase Authentication, Cloud Firestore, LocalStorage, Fetch API, Git and GitHub.

## Shared integration contract
Agree on route names, Firebase initialization/auth context, Firestore collection fields, shared profile identifiers, and component exports before cross-module integration.

## Environment
Copy `.env.example` to an untracked `.env.local` and provide the Firebase `VITE_FIREBASE_*` values locally. Never commit real credentials.
