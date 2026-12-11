import { MarketplaceProductDetail } from "@/types/marketplace"
import { Card } from "@/components/ui/card"

interface ProductContentProps {
  product: MarketplaceProductDetail
  id?: string
}

export const ProductContent: React.FC<ProductContentProps> = ({ product, id }) => {
  // For now, we'll use the description from the API
  // In the future, this could be extended with rich content from a CMS
  const productContent =
    product.description ||
    `
    <h2 class="text-xl sm:text-2xl font-bold text-gray-900">توضیحات کامل محصول</h2>
    
    <p class="text-base sm:text-lg leading-relaxed text-gray-800 mb-6">
      اطلاعات بیشتری برای این محصول در دسترس نیست.
    </p>
  `

  return (
    <Card id={id} className="space-y-8 p-4 lg:p-6 rounded-2xl">
      {/* Product Description */}
      <article className="prose prose-lg sm:prose-xl max-w-none text-right">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
          توضیحات
        </h3>
        <div
          className="text-base sm:text-lg leading-relaxed text-gray-800 mt-4"
          dangerouslySetInnerHTML={{ __html: productContent }}
        />
      </article>

      {/* Rich Content Section */}
      {product.rich_content && (
        <article className="prose prose-lg sm:prose-xl max-w-none text-right">
          <div
            className="text-base sm:text-lg leading-relaxed text-gray-800"
            dangerouslySetInnerHTML={{ __html: product.rich_content }}
          />
        </article>
      )}
    </Card>
  )
}
