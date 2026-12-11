# Back Navigation Components

This module provides a comprehensive solution for managing back navigation with localStorage support, allowing you to store and retrieve back paths for better user experience.

## Components

### BackButton

A reusable button component that handles back navigation with localStorage support.

#### Props

- `useStoredPath?: boolean` - If true, first check localStorage for a stored back path
- `fallbackPath?: string` - Custom fallback path if no stored path and browser back is not available
- `clearAfterNavigation?: boolean` - Whether to clear the stored path after navigation (default: true)
- `children?: React.ReactNode` - Custom text for the button (default: "بازگشت")
- `className?: string` - Additional CSS classes
- `variant?: string` - Button variant (default: "ghost")
- `size?: string` - Button size (default: "default")
- `disabled?: boolean` - Whether the button is disabled

#### Usage Examples

```tsx
import { BackButton } from "@/components/shared";

// Basic usage - uses browser back()
<BackButton />

// With localStorage support
<BackButton useStoredPath={true} />

// With custom fallback path
<BackButton useStoredPath={true} fallbackPath="/home" />

// Custom styling
<BackButton
  useStoredPath={true}
  variant="outline"
  className="custom-class"
>
  بازگشت به صفحه قبل
</BackButton>
```

## Utilities

### Back Navigation Utilities

Located in `src/lib/utils/back-navigation.ts`

#### Functions

- `setBackPath(path: string)` - Store a path in localStorage
- `getBackPath()` - Retrieve the stored path from localStorage
- `clearBackPath()` - Remove the stored path from localStorage
- `hasBackPath()` - Check if a stored path exists

#### Usage Examples

```tsx
import {
  setBackPath,
  getBackPath,
  clearBackPath,
  hasBackPath,
} from "@/lib/utils/back-navigation";

// Store current page as back destination
setBackPath("/courses/javascript-basics");

// Check if back path exists
if (hasBackPath()) {
  const backPath = getBackPath();
  // Navigate to stored path
}

// Clear stored path
clearBackPath();
```

## Hook

### useBackNavigation

A custom hook that provides easy access to back navigation functionality.

#### Methods

- `goBack(useStoredPath?, fallbackPath?, clearAfterNavigation?)` - Navigate back
- `storeBackPath(path?)` - Store current path as back destination
- `navigateWithBackPath(targetPath, backPath?)` - Navigate to new page while storing back path
- `getBackPath()` - Get stored back path
- `clearBackPath()` - Clear stored back path
- `hasBackPath()` - Check if stored path exists

#### Usage Examples

```tsx
import { useBackNavigation } from "@/hooks/use-back-navigation";

function MyComponent() {
  const { goBack, storeBackPath, navigateWithBackPath } = useBackNavigation();

  // Store current page and navigate to course details
  const handleCourseClick = (courseId: string) => {
    navigateWithBackPath(`/courses/${courseId}`);
  };

  // Go back using stored path if available
  const handleBackClick = () => {
    goBack(true, "/courses");
  };

  // Store current page as back destination
  const handleStoreCurrentPage = () => {
    storeBackPath();
  };

  return (
    <div>
      <button onClick={handleBackClick}>Back</button>
      <button onClick={handleStoreCurrentPage}>Store Current Page</button>
    </div>
  );
}
```

## Use Cases

### 1. Course Details Page

When navigating from course list to course details, store the course list page as the back destination.

```tsx
// In course list component
const { navigateWithBackPath } = useBackNavigation();

const handleCourseClick = (courseId: string) => {
  navigateWithBackPath(`/courses/${courseId}`, "/courses");
};
```

### 2. Payment Flow

Store the basket page when navigating to payment, so users can return to their basket.

```tsx
// In basket component
const { navigateWithBackPath } = useBackNavigation();

const handleProceedToPayment = () => {
  navigateWithBackPath("/payment", "/basket");
};
```

### 3. Product Details

Store the marketplace page when viewing product details.

```tsx
// In marketplace component
const { navigateWithBackPath } = useBackNavigation();

const handleProductClick = (productId: string) => {
  navigateWithBackPath(`/marketplace/${productId}`, "/marketplace");
};
```

### 4. Blog Details

Store the blog list page when viewing blog details.

```tsx
// In blog list component
const { navigateWithBackPath } = useBackNavigation();

const handleBlogClick = (blogId: string) => {
  navigateWithBackPath(`/blogs/${blogId}`, "/blogs");
};
```

## Integration with Existing Components

You can easily replace existing back buttons with the new BackButton component:

```tsx
// Before
<Button onClick={() => router.back()}>Back</Button>

// After
<BackButton useStoredPath={true} />
```

## Best Practices

1. **Always provide fallback paths** for better user experience
2. **Clear stored paths after navigation** to prevent stale data
3. **Use the hook for complex navigation logic** and the component for simple cases
4. **Store back paths before navigation** rather than after
5. **Consider the user flow** when deciding which page to store as back destination
