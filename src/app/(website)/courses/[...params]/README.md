# Course Details Page - Scroll to Chapter Feature

## Overview

The course details page now supports a query parameter `scrollToChapter` that allows automatic scrolling to the active chapter when the page loads.

## Usage

### Query Parameter

Add `scrollToChapter=true` to the URL query parameters to enable automatic scrolling:

```
/courses/{courseId}/{courseSlug}?scrollToChapter=true
```

### Behavior

- **When `scrollToChapter=true`**: The page will automatically scroll to the active chapter
  - If the user has a `latest_watched_chapter`, it will scroll to that chapter
  - If no watched chapter exists, it will scroll to the first chapter
- **When `scrollToChapter` is not present or `false`**: No automatic scrolling occurs

### Example Links

```tsx
// Link to course with scroll to chapter enabled
<Link href={`/courses/${course.id}/${course.slug}?scrollToChapter=true`}>
  Continue Learning
</Link>

// Regular course link (no scrolling)
<Link href={`/courses/${course.id}/${course.slug}`}>
  View Course
</Link>
```

### Implementation Details

The feature is implemented in:

- `page.tsx`: Accepts the `scrollToChapter` query parameter
- `_components/course-content/index.tsx`: Handles the scrolling logic using `useEffect` and `useRef`

The scrolling uses smooth behavior and centers the active chapter in the viewport.
