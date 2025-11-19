"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Clock, Leaf, MessageCircle } from "lucide-react"
import { useRouter } from "next/navigation"

interface MenuItemCardProps {
  id: number
  name: string
  description: string
  price: number
  image: string
  rating?: number
  reviewCount?: number
  isVeg?: boolean
  isPopular?: boolean
  prepTime?: string
  onAddToCart?: (id: number) => void
  cartQuantity?: number
  onRemoveFromCart?: (id: number) => void
  showReviewsLink?: boolean
}

export function MenuItemCard({
  id,
  name,
  description,
  price,
  image,
  rating = 0,
  reviewCount = 0,
  isVeg = false,
  isPopular = false,
  prepTime,
  onAddToCart,
  cartQuantity = 0,
  onRemoveFromCart,
  showReviewsLink = true,
}: MenuItemCardProps) {
  const router = useRouter()

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row">
          <div className="flex-1 p-4 sm:p-6">
            {/* Header with badges */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2 flex-wrap">
                {isVeg && <Leaf className="w-4 h-4 text-green-600 flex-shrink-0" />}
                {isPopular && (
                  <Badge variant="secondary" className="text-xs">
                    Popular
                  </Badge>
                )}
              </div>
              {rating > 0 && (
                <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-foreground">{rating.toFixed(1)}</span>
                  <span className="text-xs text-muted-foreground">({reviewCount})</span>
                </div>
              )}
            </div>

            {/* Item details */}
            <h3 className="font-bold text-lg text-foreground mb-2">{name}</h3>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-2">{description}</p>

            {/* Price and prep time */}
            <div className="flex items-center justify-between mb-4">
              <p className="font-bold text-xl text-foreground">₹{price}</p>
              {prepTime && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{prepTime}</span>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex gap-2">
              {onAddToCart && (
                <div className="flex-1 flex gap-2">
                  {cartQuantity > 0 ? (
                    <div className="flex items-center gap-2 flex-1">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 bg-transparent"
                        onClick={() => onRemoveFromCart?.(id)}
                      >
                        −
                      </Button>
                      <span className="font-medium min-w-[30px] text-center">{cartQuantity}</span>
                      <Button size="sm" className="flex-1" onClick={() => onAddToCart(id)}>
                        +
                      </Button>
                    </div>
                  ) : (
                    <Button size="sm" className="flex-1" onClick={() => onAddToCart(id)}>
                      Add to Cart
                    </Button>
                  )}
                </div>
              )}
              {showReviewsLink && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => router.push(`/menu/${id}/reviews`)}
                  className="flex-1"
                >
                  <MessageCircle className="w-4 h-4 mr-1" />
                  Reviews
                </Button>
              )}
            </div>
          </div>

          {/* Image */}
          <div className="w-full sm:w-32 h-32 bg-muted flex-shrink-0">
            <img src={image || "/placeholder.svg"} alt={name} className="w-full h-full object-cover" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
