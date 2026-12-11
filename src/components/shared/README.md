# Shared Components

This folder contains reusable components that can be used across the application for common UI patterns.

## Components

### ErrorState

A reusable error state component for displaying error messages with optional retry functionality.

```tsx
import { ErrorState } from "@/components/shared";

// Basic usage
<ErrorState />

// Custom usage
<ErrorState
  title="خطا در بارگذاری دوره‌ها"
  description="متأسفانه مشکلی در بارگذاری دوره‌ها پیش آمده است."
  buttonText="تلاش مجدد"
  onRetry={() => window.location.reload()}
  icon={<CustomIcon />}
  className="custom-class"
/>
```

**Props:**

- `title?: string` - Error title (default: "خطا در بارگذاری")
- `description?: string` - Error description (default: "متأسفانه مشکلی پیش آمده است.")
- `buttonText?: string` - Button text (default: "تلاش مجدد")
- `onRetry?: () => void` - Retry function
- `icon?: React.ReactNode` - Custom icon
- `className?: string` - Additional CSS classes

### EmptyState

A reusable empty state component for displaying when no data is available.

```tsx
import { EmptyState } from "@/components/shared";

// Basic usage
<EmptyState />

// Custom usage with action button
<EmptyState
  title="هیچ دوره‌ای یافت نشد"
  description="لطفاً فیلترهای خود را تغییر دهید."
  buttonText="پاک کردن فیلترها"
  onAction={() => window.location.href = "/courses"}
  showButton={true}
  icon={<CustomIcon />}
  className="custom-class"
/>
```

**Props:**

- `title?: string` - Empty state title (default: "هیچ موردی یافت نشد")
- `description?: string` - Empty state description (default: "در حال حاضر هیچ موردی وجود ندارد.")
- `buttonText?: string` - Button text (default: "بازگشت")
- `onAction?: () => void` - Action function
- `icon?: React.ReactNode` - Custom icon
- `className?: string` - Additional CSS classes
- `showButton?: boolean` - Whether to show the action button (default: false)

### LoadingState

A reusable loading state component for displaying loading indicators and skeletons.

```tsx
import { LoadingState } from "@/components/shared";

// Spinner loading
<LoadingState showSpinner={true} message="در حال بارگذاری..." />

// Skeleton loading with custom component
<LoadingState
  skeletonCount={6}
  skeletonComponent={<CourseCardSkeleton />}
  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
/>

// Default skeleton loading
<LoadingState skeletonCount={8} />
```

**Props:**

- `skeletonCount?: number` - Number of skeleton items (default: 6)
- `skeletonComponent?: React.ReactNode` - Custom skeleton component
- `className?: string` - Additional CSS classes
- `message?: string` - Loading message (default: "در حال بارگذاری...")
- `showSpinner?: boolean` - Show spinner instead of skeletons (default: false)

## Usage Examples

### Infinite Scrolling Pattern

```tsx
"use client";

import { usePaginatedData } from "@/hooks/use-infinite-fetch";
import { ErrorState, EmptyState, LoadingState } from "@/components/shared";

export default function MyList({ initialData }) {
  const { items, ref, isLoading, isError, isFetchingNextPage, refetch } =
    usePaginatedData<DataType>(buildApiUrl(), initialData);

  // Loading state - only show if no initial data and loading
  if (isLoading && items.length === 0) {
    return (
      <LoadingState
        skeletonCount={6}
        skeletonComponent={<MyItemSkeleton />}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      />
    );
  }

  // Empty state - only show if no items and not loading
  if (items.length === 0 && !isLoading) {
    return (
      <EmptyState
        title="هیچ موردی یافت نشد"
        description="در حال حاضر هیچ موردی وجود ندارد."
        showButton={false}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Main grid with items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <MyItemComponent item={item} key={item.id} />
        ))}
      </div>

      {/* Intersection observer ref for infinite scrolling */}
      <div ref={ref} className="h-4" />

      {/* Loading more indicator */}
      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <LoadingState
            showSpinner={true}
            message="در حال بارگذاری موارد بیشتر..."
          />
        </div>
      )}

      {/* Partial error state for pagination failures */}
      {isError && items.length > 0 && (
        <div className="flex justify-center py-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 max-w-md text-center">
            <p className="text-red-700 text-sm mb-3">
              خطا در بارگذاری موارد بیشتر
            </p>
            <button
              onClick={() => refetch()}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm transition-colors"
            >
              تلاش مجدد
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
```

**Key Improvements:**

1. **Graceful Error Handling**: Instead of showing a full error state that hides all data, we show existing items and display a partial error message only for pagination failures.

2. **Conditional Loading State**: Loading skeleton is only shown when there's no initial data and the component is loading.

3. **Retry Mechanism**: Users can retry failed pagination attempts without losing their current view.

4. **Better UX**: Users can still interact with and view the data that was successfully loaded before the error occurred.

5. **Prevent Infinite Retry**: The hook automatically stops trying to fetch more data when there's an error, preventing infinite retry loops. Users can manually retry using the retry button.

### ProvinceSelect

A select component for provinces with infinite scrolling support.

**Props:**

- `value?: string` - The selected province ID or title
- `onValueChange: (value: string) => void` - Callback when province selection changes
- `disabled?: boolean` - Whether the select is disabled
- `placeholder?: string` - Placeholder text
- `initialData?: PaginatedProvinceResponse` - Initial province data from server

**Usage:**

```tsx
<ProvinceSelect
  value={selectedProvince}
  onValueChange={setSelectedProvince}
  initialData={initialProvinceData}
/>
```

### CitySelect

A select component for cities with infinite scrolling support. Depends on selected province.

**Props:**

- `value?: string` - The selected city ID or title
- `onValueChange: (value: string) => void` - Callback when city selection changes
- `provinceId: number | null` - The selected province ID
- `disabled?: boolean` - Whether the select is disabled
- `placeholder?: string` - Placeholder text
- `initialData?: PaginatedCityResponse` - Initial city data from server

**Usage:**

```tsx
<CitySelect
  value={selectedCity}
  onValueChange={setSelectedCity}
  provinceId={selectedProvinceId}
/>
```

## Features

- **Infinite Scrolling**: Both components support infinite scrolling for large datasets
- **Server-Side Initial Data**: Can be pre-populated with server-side data for better performance
- **Profile Data Compatibility**: Automatically handles both ID and title-based values from profile data
- **TypeScript Support**: Fully typed with proper interfaces
- **Accessibility**: Built on top of Radix UI primitives for accessibility

## API Integration

The components use the following APIs:

- Provinces: `/base/provinces/?page={page}`
- Cities: `/base/cities/?page={page}&province={provinceId}`

Both APIs support pagination with `page` parameter for infinite scrolling.

## Best Practices

1. **Consistent Styling**: All components use consistent styling and follow the design system
2. **Accessibility**: Components include proper ARIA labels and semantic HTML
3. **Customization**: Components are highly customizable through props
4. **Reusability**: Components can be used across different parts of the application
5. **TypeScript**: All components are fully typed for better development experience
