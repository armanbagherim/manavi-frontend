"use client";

import { BackButton } from "./back-button";
import { useBackNavigation } from "@/hooks/use-back-navigation";
import { Button } from "@/components/ui/button";

/**
 * Example component demonstrating different ways to use back navigation
 */
export const BackNavigationExample = () => {
  const {
    goBack,
    storeBackPath,
    navigateWithBackPath,
    hasBackPath,
    getBackPath,
  } = useBackNavigation();

  const handleStoreCurrentPage = () => {
    storeBackPath();
    alert("Current page stored as back destination!");
  };

  const handleNavigateToCourse = () => {
    // Store current page and navigate to course details
    navigateWithBackPath("/courses/javascript-basics", "/courses");
  };

  const handleNavigateToProduct = () => {
    // Store current page and navigate to product details
    navigateWithBackPath("/marketplace/product-123", "/marketplace");
  };

  const handleGoBackWithStoredPath = () => {
    goBack(true, "/");
  };

  const handleGoBackWithoutStoredPath = () => {
    goBack(false, "/");
  };

  const handleCheckStoredPath = () => {
    if (hasBackPath()) {
      const path = getBackPath();
      alert(`Stored back path: ${path}`);
    } else {
      alert("No stored back path found");
    }
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-bold mb-4">Back Navigation Examples</h2>

      <div className="space-y-2">
        <h3 className="font-semibold">BackButton Component Examples:</h3>

        <div className="flex gap-2 flex-wrap">
          <BackButton />
          <BackButton useStoredPath={true} />
          <BackButton useStoredPath={true} fallbackPath="/home" />
          <BackButton variant="outline">Custom Text</BackButton>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="font-semibold">Hook Examples:</h3>

        <div className="flex gap-2 flex-wrap">
          <Button onClick={handleStoreCurrentPage}>Store Current Page</Button>

          <Button onClick={handleNavigateToCourse}>
            Navigate to Course (stores back path)
          </Button>

          <Button onClick={handleNavigateToProduct}>
            Navigate to Product (stores back path)
          </Button>

          <Button onClick={handleGoBackWithStoredPath}>
            Go Back (with stored path)
          </Button>

          <Button onClick={handleGoBackWithoutStoredPath}>
            Go Back (without stored path)
          </Button>

          <Button onClick={handleCheckStoredPath}>Check Stored Path</Button>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gray-100 rounded-lg">
        <h3 className="font-semibold mb-2">Usage Instructions:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>
            Click &quot;Store Current Page&quot; to save the current page as
            back destination
          </li>
          <li>
            Click &quot;Navigate to Course/Product&quot; to go to a new page
            while storing back path
          </li>
          <li>
            Use &quot;Go Back (with stored path)&quot; to return to the stored
            location
          </li>
          <li>
            Use &quot;Check Stored Path&quot; to see what path is currently
            stored
          </li>
          <li>
            The BackButton components will automatically use stored paths when
            useStoredPath is true
          </li>
        </ol>
      </div>
    </div>
  );
};
