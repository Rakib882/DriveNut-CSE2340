# Dashboard & Integration

Owner: Ishfaque Choedhury Abid

## Scope
- Build the main dashboard.
- Show recent community activity and community statistics.
- Integrate Open-Meteo weather data using Fetch API.
- Add user preference settings.
- Coordinate integration of Driver Feed, Driver Network & Profiles, and Community Discussions.
- Help with testing and debugging.

## Integration notes
- Use the shared React + Vite, Tailwind CSS, ShadCN/UI and React Router stack.
- Reuse the shared Firebase configuration and auth context.
- Weather API failure must not break the rest of the dashboard; include loading, error and empty states.
- Agree on shared route names, component exports and Firestore field names with the team before merging.
- Do not commit credentials or secrets.
