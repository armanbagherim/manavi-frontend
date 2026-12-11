"use client"

import { FavoriteProduct } from "@/lib/api/favorites"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { toPersianDigits } from "@/components/ui/input"
import { DocumentTextIcon } from "@/icons"
import { useToggleFavorite } from "@/hooks/use-favorites"
import { TrashIcon } from "@/icons"
import { useRouter } from "next/navigation"

interface UserFavoriteProductCardProps {
  product: FavoriteProduct
}

export function UserFavoriteProductCard({
  product,
}: UserFavoriteProductCardProps) {
  const { mutate: toggleFavorite, isPending } = useToggleFavorite()
  const router = useRouter()
  const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    toggleFavorite({
      contentType: "product",
      objectId: product.id,
      currentIsFavorite: true,
    })
  }

  const getOrderStatusText = (status: number) => {
    switch (status) {
      case 1:
        return "در انتظار پرداخت"
      case 2:
        return "پرداخت شده"
      case 3:
        return "در حال ارسال"
      case 4:
        return "تحویل شده"
      default:
        return "نامشخص"
    }
  }

  return (
    <Card className="overflow-hidden bg-white rounded-lg border border-accent">
      <Link href={`/marketplace/${product.id}/${product.slug}`}>
        <CardContent className="px-3 py-1">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Image */}
            <div className="relative w-full sm:w-32 aspect-square flex-shrink-0 mx-auto sm:mx-0">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover rounded-lg"
                />
              ) : (
                <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-gray-400 text-xs text-center">
                    بدون تصویر
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col sm:flex-row sm:justify-between min-w-0 gap-4">
              {/* Title and Badge */}
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className="text-lg font-medium hover:text-neutral-600 transition-colors line-clamp-2 flex-1">
                    {product.title}
                  </p>
                  {product.type === "digital" && (
                    <Badge
                      variant="black"
                      className="text-sm px-3 py-1 whitespace-nowrap flex-shrink-0"
                    >
                      محصول دیجیتال
                    </Badge>
                  )}
                  {product.has_bought && product.type === "physical" && (
                    <Badge
                      variant="secondary"
                      className="text-sm px-3 py-1 whitespace-nowrap flex-shrink-0 font-extralight bg-green-100 text-green-700"
                    >
                      {getOrderStatusText(product.order_status)}
                    </Badge>
                  )}
                </div>

                {/* Price and Button */}
                <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
                  <Button
                    variant="outline-black"
                    className="flex items-center rounded-xl h-10 text-xs tracking-[0.01px] hover:bg-neutral-50 hover:text-neutral-600"
                    onClick={handleRemove}
                    disabled={isPending}
                  >
                    <TrashIcon color="currentColor" />
                    <span className="text-sm">حذف از لیست</span>
                  </Button>
                  <div className="flex items-center gap-2">
                    {/* Price */}
                    {product.price > 0 && (
                      <div className="text-sm text-gray-600">
                        <span className="font-semibold text-lg text-gray-800">
                          {toPersianDigits(
                            (product.price).toLocaleString("fa-IR")
                          )}
                          <span className="text-xs text-gray-400 mr-1">
                            تومان
                          </span>
                        </span>
                      </div>
                    )}

                    {product.type === "digital" && product.has_bought && (
                      <Button
                        className="flex items-center gap-2 min-w-32 text-sm rounded-xl px-4 h-10"
                        asChild
                      >
                        <Button
                          onClick={() => {
                            router.push(
                              `/marketplace/${product.id}/${product.slug}`
                            )
                          }}
                          className="px-4"
                        >
                          <DocumentTextIcon
                            className="size-4 rotate-90"
                            color="white"
                          />
                          دانلود
                        </Button>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
