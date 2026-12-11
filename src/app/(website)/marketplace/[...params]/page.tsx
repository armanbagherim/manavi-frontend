import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton, DetailPageNavigator } from "@/components/shared"
import ProductDetailsSection from "./_components/product-details-section"
import { ProductContent } from "./_components/product-content"
import { RelatedProducts } from "./_components/related-products"
import { getMarketplaceProductById } from "../data/marketplace"
import { notFound } from "next/navigation"
import CommentSection from '@/components/comment/CommentSection'

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ params: string[] }>
}) {
  const { params: routeParams } = await params
  const productId = routeParams[0] // First param is always the ID

  const result = await getMarketplaceProductById(productId)
  if (result.success && result.data) {
    return {
      title: result.data.title,
      description: result.data.sub_title,
      openGraph: {
        title: result.data.title,
        description: result.data.sub_title,
        images: result.data.image_url ? [result.data.image_url] : [],
        type: "website",
      },
    }
  }

  // If product not found, trigger not-found page
  if (result.status === "not_found") {
    notFound()
  }

  return {
    title: "محصول",
    description: "جزئیات محصول",
  }
}

export default async function MarketplaceDetailPage({
  params,
}: {
  params: Promise<{ params: string[] }>
}) {
  const { params: routeParams } = await params
  const productId = routeParams[0] // First param is always the ID

  const result = await getMarketplaceProductById(productId)

  // Handle different response statuses
  if (!result.success) {
    switch (result.status) {
      case "not_found":
        notFound()
        break
      case "server_error":
        throw new Error("خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید.")
      case "invalid_response":
        throw new Error("خطا در پردازش پاسخ سرور.")
      default:
        throw new Error(result.message || "خطا در بارگذاری اطلاعات محصول.")
    }
  }

  // Ensure we have the product data
  if (!result.data) {
    notFound()
  }

  const productData = result.data

  // Note: slug is optional and used for SEO purposes
  // The product data is fetched using the ID, so slug validation is not needed here

  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "فروشگاه", href: "/marketplace" },
    { label: productData.title, isActive: true },
  ]

  const navigationItems = [
    { id: "content", label: "توضیحات", sectionId: "content" },
    { id: "comments", label: "نظرات", sectionId: "comments" },
    { id: "related", label: "محصولات مرتبط", sectionId: "related-products" },
  ]

  return (
    <main className="container px-4 sm:px-6 lg:px-8">
      {/* Breadcrumbs and Back Button Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 mb-8 sm:mb-12">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton
          useStoredPath={true}
          fallbackPath="/marketplace"
          variant="link"
        />
      </div>

      {/* Product Content */}
      <section className="flex-1 flex flex-col gap-4 sm:gap-6">
        <ProductDetailsSection product={productData} />
        <DetailPageNavigator navigationItems={navigationItems} />
        <ProductContent id={navigationItems[0].sectionId} product={productData} />
        <CommentSection id={navigationItems[1].sectionId} objectId={productId} contentType="product" subject={productData.title} />
      </section>


      {/* Related Products */}
      <section id={navigationItems[2].sectionId} className="mt-8 sm:mt-12 lg:mt-16">
        <RelatedProducts currentProductId={productData.id.toString()} />
      </section>
    </main>
  )
}
