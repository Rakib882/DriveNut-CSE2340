# Community Discussion & Updates

Responsible member: Rakib Mahmud

Implemented requirements from the approved DriveNut proposal:
- Ask questions within the community.
- Answer community questions.
- Participate in discussions.
- Share useful driving-related information.
- Publish community updates.
- Filter discussions by category.

## Firestore
- `discussions/{discussionId}`: title, body, category, authorId, authorName, createdAt, updatedAt, status.
- `discussions/{discussionId}/replies/{replyId}`: body, authorId, authorName, createdAt, updatedAt.
- `communityUpdates/{updateId}`: title, body, category, authorId, authorName, createdAt, updatedAt.

The UI uses the shared Firebase app from `src/lib/firebase.js`. Publishing and answering require a signed-in Firebase user. Add Firebase configuration through the `VITE_FIREBASE_*` variables in an untracked `.env.local` file. Authentication screens and Firestore security rules must be completed/confirmed with the Driver Network owner before end-to-end use.

## Files
- `src/features/discussions/DiscussionsPage.jsx`
- `src/features/discussions/discussions.css`

No extra product features beyond the proposal are included.
