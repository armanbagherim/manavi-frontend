# Notifications System

This directory contains the notifications system for the user profile section.

## Features

- **Infinite Scrolling**: Loads notifications dynamically as the user scrolls
- **Real-time Updates**: Shows unseen count and total count
- **Mark as Seen**: Click on unseen notifications to mark them as read
- **Responsive Design**: Works on all device sizes
- **Loading States**: Proper loading indicators and skeleton screens
- **Error Handling**: Retry mechanism for failed requests

## API Endpoints

- `GET /messaging/is-app-message/` - Fetch paginated notifications
- `POST /messaging/is-app-message/{id}/seen/` - Mark notification as seen

## Components

- `NotificationList` - Main container with infinite scrolling
- `NotificationItem` - Individual notification card
- `NotificationSkeleton` - Loading skeleton for notifications

## Data Structure

```typescript
interface NotificationResponse {
  unseen_count: number;
  count: number;
  next: string | null;
  previous: string | null;
  results: NotificationMessage[];
}

interface NotificationMessage {
  id: number;
  title: string;
  content: string;
  created_at: string;
  is_seen: boolean;
  event_type: number;
  event_data: string;
}
```

## Usage

The notifications page is automatically dynamic and will fetch the latest data on each visit. The infinite scrolling is handled by the `usePaginatedData` hook from `@/hooks/use-infinite-fetch`.
