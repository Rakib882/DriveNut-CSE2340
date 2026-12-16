# Community Discussion & Updates Module

Owner: Rakib Mahmud (GitHub: Rakib882)
Branch: `feature/discussions`

## Scope

This module is responsible for:
- Asking questions within the driver community.
- Answering community questions.
- Participating in discussions.
- Sharing useful driving-related information.
- Publishing community updates.
- Filtering discussions by category.

## Suggested UI components

- `DiscussionList` — lists community discussions.
- `DiscussionCard` — shows title, author, category, excerpt and activity.
- `DiscussionDetails` — displays a discussion and its replies.
- `DiscussionForm` — creates or edits a discussion.
- `ReplyForm` — adds an answer or reply.
- `CategoryFilter` — filters discussions by category.
- `CommunityUpdates` — displays community announcements/updates.

## Suggested Firestore collections

### `discussions/{discussionId}`
Suggested fields:
- `title: string`
- `body: string`
- `category: string`
- `authorId: string` (Firebase Auth UID)
- `authorName: string`
- `createdAt: Timestamp`
- `updatedAt: Timestamp`
- `status: "open" | "closed"`

### `discussions/{discussionId}/replies/{replyId}`
Suggested fields:
- `body: string`
- `authorId: string`
- `authorName: string`
- `createdAt: Timestamp`
- `updatedAt: Timestamp`

### `communityUpdates/{updateId}`
Suggested fields:
- `title: string`
- `body: string`
- `category: string`
- `authorId: string`
- `createdAt: Timestamp`

These are proposed integration contracts; confirm shared field names and access rules with the team before implementation.

## Integration conventions

- Use the project's React + Vite, Tailwind CSS, ShadCN/UI and React Router stack.
- Keep module UI under `src/features/discussions/` (or agree on an alternative with the team).
- Keep Firestore access in a module service/repository file, not directly inside presentation components.
- Use the shared Firebase configuration and authenticated user context; do not create a second Firebase app.
- Show loading, empty and error states.
- Validate required fields before writing to Firestore.
- Do not commit Firebase secrets or private credentials.

## Proposed module folder

```text
src/features/discussions/
  components/
    CategoryFilter.jsx
    DiscussionCard.jsx
    DiscussionForm.jsx
    DiscussionList.jsx
    DiscussionDetails.jsx
    ReplyForm.jsx
    CommunityUpdates.jsx
  pages/
    DiscussionsPage.jsx
    DiscussionDetailsPage.jsx
  services/
    discussionService.js
  hooks/
    useDiscussions.js
```

## Pull request checklist

- [ ] Feature works locally.
- [ ] Loading, empty and error states are handled.
- [ ] Firestore reads/writes use the shared schema.
- [ ] No secrets or unrelated files are included.
- [ ] Tested with the team's current main branch.
- [ ] PR targets `main` and includes screenshots for UI changes.
