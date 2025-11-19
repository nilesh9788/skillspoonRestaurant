"use client"

import type React from "react"

import { useEffect, useMemo, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Star, ArrowLeft, ThumbsUp } from "lucide-react"
import { menuItems } from "@/lib/menu-data"

type Review = {
  id: string
  name: string
  rating: number
  comment: string
  createdAt: string
  helpful?: number
}

export default function ItemReviewsPage() {
  const params = useParams()
  const router = useRouter()
  const id = Number(params.id)
  const item = useMemo(() => menuItems.find((m) => m.id === id), [id])

  const [reviews, setReviews] = useState<Review[]>([])
  const [name, setName] = useState("")
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [canReview, setCanReview] = useState(false)
  const [sortBy, setSortBy] = useState<"recent" | "helpful" | "rating">("recent")

  useEffect(() => {
    if (!item) return
    // Load existing reviews
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(`reviews:${id}`)
      if (saved) setReviews(JSON.parse(saved))

      // Gate: only allow post if purchased
      const purchasedIds = JSON.parse(localStorage.getItem("purchasedItemIds") || "[]") as number[]
      const purchasedNames = JSON.parse(localStorage.getItem("purchasedItemNames") || "[]") as string[]
      setCanReview(purchasedIds.includes(id) || (item?.name ? purchasedNames.includes(item.name) : false))
    }
  }, [id, item])

  const saveReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !rating || !comment) return
    const newReview: Review = {
      id: Math.random().toString(36).slice(2),
      name,
      rating,
      comment,
      createdAt: new Date().toISOString(),
      helpful: 0,
    }
    const next = [newReview, ...reviews]
    setReviews(next)
    if (typeof window !== "undefined") {
      localStorage.setItem(`reviews:${id}`, JSON.stringify(next))
    }
    setName("")
    setRating(5)
    setComment("")
  }

  const sortedReviews = useMemo(() => {
    const sorted = [...reviews]
    if (sortBy === "helpful") {
      return sorted.sort((a, b) => (b.helpful || 0) - (a.helpful || 0))
    } else if (sortBy === "rating") {
      return sorted.sort((a, b) => b.rating - a.rating)
    }
    return sorted // recent (default)
  }, [reviews, sortBy])

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0)
    return (sum / reviews.length).toFixed(1)
  }, [reviews])

  const ratingDistribution = useMemo(() => {
    const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
    reviews.forEach((r) => {
      dist[r.rating as keyof typeof dist]++
    })
    return dist
  }, [reviews])

  const markHelpful = (reviewId: string) => {
    setReviews((prev) => prev.map((r) => (r.id === reviewId ? { ...r, helpful: (r.helpful || 0) + 1 } : r)))
    if (typeof window !== "undefined") {
      localStorage.setItem(
        `reviews:${id}`,
        JSON.stringify(reviews.map((r) => (r.id === reviewId ? { ...r, helpful: (r.helpful || 0) + 1 } : r))),
      )
    }
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-background p-4 max-w-2xl mx-auto">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div className="mt-4">Item not found.</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border p-4 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex-1">
            <h1 className="font-sans font-bold text-xl text-foreground">{item.name}</h1>
            <p className="text-sm text-muted-foreground">Reviews & Ratings</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-6">
        <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
          <CardContent className="p-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-foreground">{averageRating}</span>
                  <span className="text-muted-foreground">/ 5</span>
                </div>
                <div className="flex gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.round(Number.parseFloat(averageRating))
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">{reviews.length} reviews</p>
              </div>

              {/* Rating distribution */}
              <div className="space-y-1">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground w-6">{rating}★</span>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400"
                        style={{
                          width: `${reviews.length > 0 ? (ratingDistribution[rating as keyof typeof ratingDistribution] / reviews.length) * 100 : 0}%`,
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-8 text-right">
                      {ratingDistribution[rating as keyof typeof ratingDistribution]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reviews List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Reviews</CardTitle>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "recent" | "helpful" | "rating")}
                className="text-sm border rounded px-2 py-1 bg-background"
              >
                <option value="recent">Most Recent</option>
                <option value="helpful">Most Helpful</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {sortedReviews.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
              </div>
            )}
            {sortedReviews.map((r) => (
              <div key={r.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="font-semibold text-foreground">{r.name}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex gap-0.5">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(r.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-foreground leading-relaxed mb-3">{r.comment}</p>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => markHelpful(r.id)}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  <ThumbsUp className="w-3 h-3 mr-1" />
                  Helpful ({r.helpful || 0})
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Write Review */}
        <Card>
          <CardHeader>
            <CardTitle>Write a Review</CardTitle>
          </CardHeader>
          <CardContent>
            {!canReview && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 text-sm text-blue-900">
                You can post a review after your bill is confirmed for this dish. You can still read reviews above.
              </div>
            )}
            <form onSubmit={saveReview} className="space-y-4">
              <div>
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  disabled={!canReview}
                />
              </div>
              <div>
                <Label>Rating</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Button
                      key={n}
                      type="button"
                      variant={rating === n ? "default" : "outline"}
                      size="sm"
                      className="h-10 w-10 p-0"
                      onClick={() => setRating(n)}
                      disabled={!canReview}
                    >
                      <Star className={`w-4 h-4 ${rating >= n ? "fill-yellow-400 text-yellow-400" : ""}`} />
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <Label htmlFor="comment">Your Review</Label>
                <Textarea
                  id="comment"
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience - taste, portion, quality, etc."
                  disabled={!canReview}
                />
              </div>
              <Button type="submit" disabled={!canReview} className="w-full">
                Submit Review
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
