"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ThumbsUp, MessageCircle, Filter } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Review {
  id: string
  name: string
  avatar: string
  rating: number
  date: string
  title: string
  comment: string
  helpful: number
  verified: boolean
}

interface RestaurantReviewsProps {
  restaurantName: string
  averageRating: number
  totalReviews: number
  ratingDistribution: Record<number, number>
}

export function RestaurantReviewsSection({
  restaurantName,
  averageRating,
  totalReviews,
  ratingDistribution,
}: RestaurantReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "1",
      name: "Priya S.",
      avatar: "P",
      rating: 5,
      date: "2 days ago",
      title: "Exceptional dining experience!",
      comment:
        "Amazing food quality and outstanding service. The biryani was absolutely delicious and the ambiance was perfect for our anniversary celebration. Highly recommend!",
      helpful: 24,
      verified: true,
    },
    {
      id: "2",
      name: "Rahul M.",
      avatar: "R",
      rating: 4,
      date: "1 week ago",
      title: "Great food, good service",
      comment:
        "Good ambiance and tasty food. The paneer tikka was perfectly cooked. Will definitely visit again. Only minor issue was the wait time during peak hours.",
      helpful: 18,
      verified: true,
    },
    {
      id: "3",
      name: "Anjali K.",
      avatar: "A",
      rating: 5,
      date: "2 weeks ago",
      title: "Best restaurant in the area",
      comment:
        "Consistently excellent food and service. The staff is very attentive and the portions are generous. Worth every penny!",
      helpful: 32,
      verified: true,
    },
  ])

  const [showReviewForm, setShowReviewForm] = useState(false)
  const [sortBy, setSortBy] = useState("recent")
  const [filterRating, setFilterRating] = useState("all")
  const [newReview, setNewReview] = useState({
    name: "",
    rating: 5,
    title: "",
    comment: "",
  })

  const handleSubmitReview = () => {
    if (newReview.name && newReview.title && newReview.comment) {
      const review: Review = {
        id: String(reviews.length + 1),
        name: newReview.name,
        avatar: newReview.name.charAt(0).toUpperCase(),
        rating: newReview.rating,
        date: "just now",
        title: newReview.title,
        comment: newReview.comment,
        helpful: 0,
        verified: false,
      }
      setReviews([review, ...reviews])
      setNewReview({ name: "", rating: 5, title: "", comment: "" })
      setShowReviewForm(false)
    }
  }

  const filteredReviews = reviews.filter(
    (review) => filterRating === "all" || review.rating === Number.parseInt(filterRating),
  )

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === "helpful") return b.helpful - a.helpful
    if (sortBy === "highest") return b.rating - a.rating
    if (sortBy === "lowest") return a.rating - b.rating
    return 0
  })

  return (
    <div className="space-y-4">
      {/* Rating Summary Card */}
      <Card className="shadow-sm border border-border">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Overall Rating */}
            <div className="flex flex-col items-center justify-center p-3 bg-muted/30 rounded-lg">
              <div className="text-4xl font-bold text-primary mb-1">{averageRating.toFixed(1)}</div>
              <div className="flex items-center gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= Math.round(averageRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <div className="text-xs text-muted-foreground font-medium">{totalReviews} reviews</div>
            </div>

            {/* Rating Distribution */}
            <div className="md:col-span-2 space-y-2">
              {[5, 4, 3, 2, 1].map((rating) => {
                const count = ratingDistribution[rating] || 0
                const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0
                return (
                  <div key={rating} className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5 w-12">
                      <span className="text-xs font-medium">{rating}</span>
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    </div>
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-8 text-right">{count}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Write Review Button */}
      <Button onClick={() => setShowReviewForm(!showReviewForm)} className="w-full h-10 text-sm font-medium shadow-sm">
        <MessageCircle className="w-4 h-4 mr-2" />
        Write a Review
      </Button>

      {/* Review Form */}
      {showReviewForm && (
        <Card className="shadow-sm border border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Share Your Experience</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-xs font-medium">
                  Your Name
                </Label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="rating" className="text-xs font-medium">
                  Rating
                </Label>
                <Select
                  value={String(newReview.rating)}
                  onValueChange={(value) => setNewReview({ ...newReview, rating: Number.parseInt(value) })}
                >
                  <SelectTrigger className="w-full h-10 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <SelectItem key={rating} value={String(rating)}>
                        {rating} Star{rating !== 1 ? "s" : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="title" className="text-xs font-medium">
                Review Title
              </Label>
              <input
                id="title"
                type="text"
                placeholder="Summarize your experience"
                value={newReview.title}
                onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="comment" className="text-xs font-medium">
                Your Review
              </Label>
              <Textarea
                id="comment"
                placeholder="Tell us about your dining experience..."
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-20 resize-none"
              />
            </div>

            <div className="flex gap-2 pt-1">
              <Button onClick={handleSubmitReview} className="flex-1 h-10 text-sm font-medium">
                Submit Review
              </Button>
              <Button
                onClick={() => setShowReviewForm(false)}
                variant="outline"
                className="flex-1 h-10 text-sm font-medium"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters and Sort */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="flex-1">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full h-10 text-sm">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="helpful">Most Helpful</SelectItem>
              <SelectItem value="highest">Highest Rated</SelectItem>
              <SelectItem value="lowest">Lowest Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1">
          <Select value={filterRating} onValueChange={setFilterRating}>
            <SelectTrigger className="w-full h-10 text-sm">
              <Star className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Ratings</SelectItem>
              <SelectItem value="5">5 Stars</SelectItem>
              <SelectItem value="4">4 Stars</SelectItem>
              <SelectItem value="3">3 Stars</SelectItem>
              <SelectItem value="2">2 Stars</SelectItem>
              <SelectItem value="1">1 Star</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-3">
        {sortedReviews.length > 0 ? (
          sortedReviews.map((review) => (
            <Card key={review.id} className="shadow-sm hover:shadow-md transition-shadow border border-border">
              <CardContent className="p-3">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2 flex-1">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                      <span className="text-primary-foreground text-xs font-bold">{review.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-semibold text-sm text-foreground">{review.name}</span>
                        {review.verified && (
                          <Badge
                            variant="secondary"
                            className="text-xs bg-green-100 text-green-700 border-green-200 px-2 py-0.5"
                          >
                            Verified
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 mb-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-3.5 h-3.5 ${
                        star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>

                <h4 className="font-semibold text-sm text-foreground mb-1">{review.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-2">{review.comment}</p>

                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-muted-foreground hover:text-primary hover:bg-primary/5 h-8 px-2"
                >
                  <ThumbsUp className="w-3 h-3 mr-1" />
                  Helpful ({review.helpful})
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="shadow-sm border border-border">
            <CardContent className="p-6 text-center">
              <MessageCircle className="w-10 h-10 text-muted-foreground/30 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No reviews found for this filter.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
