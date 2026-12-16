# Driver Network & Profiles

Owner: J.M Jayed

## Scope
- User registration and login.
- Create and manage driver profiles.
- Edit profile information.
- Search and discover other drivers.
- Follow or connect with other drivers.
- View driver profiles.

## Integration notes
- Firebase Authentication is the identity source; use the shared Firebase configuration.
- Coordinate profile fields and connection/follow data model with all module owners.
- Protect profile edits so users can update only their own profile.
- Include loading, empty and error states.
- Do not commit credentials or secrets.
