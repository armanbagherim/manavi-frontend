"use client"

import { OrderItemProduct } from "@/types/order"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { toPersianDigits } from "@/components/ui/input"
import { FavoriteToggle } from "@/components/shared"

interface OrderProductCardProps {
  product: OrderItemProduct
}

export function OrderProductCard({ product }: OrderProductCardProps) {
  const getStatusText = (status: string) => {
    switch (status) {
      case "Processing":
        return "در حال پردازش"
      case "Cancelled":
        return "لغو شده"
      case "Delivered":
        return "ارسال شده"
      case "Confirmed":
        return "ثبت شده"
      case "تایید شده":
        return "تایید شده"
      default:
        return status
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Processing":
        return "bg-info-400 text-white"
      case "Cancelled":
        return "bg-red-100 text-red-700"
      case "Delivered":
        return "bg-green-100 text-green-700"
      case "Confirmed":
        return "bg-gray-100 text-info-400"
      case "تایید شده":
        return "bg-blue-100 text-blue-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const handleDownload = () => {
    if (product?.file_url) {
      window.open(product?.file_url, "_blank")
    }
  }

  return (
    <Card className="overflow-hidden bg-white rounded-lg border border-accent">
      <CardContent className="px-3 py-1">
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href={`/marketplace/${product.id}`}>
            {/* Image */}
            <div className="relative w-full sm:w-32 aspect-square flex-shrink-0 mx-auto sm:mx-0">
              {product.product_image_url ? (
                <Image
                  src={product.product_image_url}
                  alt={product.product_title}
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
          </Link>

          {/* Content */}
          <div className="flex-1 flex flex-col sm:flex-row sm:justify-between min-w-0 gap-4">
            {/* Title and Badge */}
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2 mb-2">
                <Link
                  href={`/marketplace/${product.id}`}
                  className="text-lg font-medium hover:text-neutral-600 transition-colors line-clamp-2 flex-1"
                >
                  {product.product_title}
                </Link>
                <div className="flex flex-col gap-2 items-end">
                  {product.product_type === "digital" ? (
                    <Badge variant="black" className="text-sm px-3">
                      محصول دیجیتال
                    </Badge>
                  ) : (
                    <Badge
                      variant="secondary"
                      className={`text-sm px-3 py-1 whitespace-nowrap flex-shrink-0 font-extralight ${getStatusColor(
                        product.order_status.name
                      )}`}
                    >
                      {getStatusText(product.order_status.name)}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Price and Actions */}
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
                <FavoriteToggle
                  contentType="product"
                  objectId={product.id}
                  isFavorite={product.is_favorite}
                  size="md"
                  variant="icon"
                />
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

                  {/* Action Button */}
                  {product.product_type === "digital" ? (
                    <Button
                      size="sm"
                      className="flex items-center gap-2 min-w-28 text-sm rounded-xl px-4"
                      onClick={handleDownload}
                      disabled={!product.file_url}
                    >
                      <Download className="size-4" />
                      دانلود
                    </Button>
                  ) : (
                    <Badge
                      variant="secondary"
                      className="text-sm px-3 py-1 whitespace-nowrap flex-shrink-0 bg-gray-100 text-gray-700"
                    >
                      {toPersianDigits(product.quantity.toString())} عدد
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
