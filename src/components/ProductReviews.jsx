"use client";

import { useState, useEffect } from "react";
import { Star, ThumbsUp, ThumbsDown } from "lucide-react";

export default function ProductReviews({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    name: "",
    email: "",
    comment: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sample reviews (in production, fetch from Supabase)
  const sampleReviews = [
    {
      id: 1,
      name: "Rajesh Kumar",
      rating: 5,
      comment: "Excellent quality and beautiful design. Very satisfied with the purchase!",
      date: "2024-01-15",
      helpful: 12
    },
    {
      id: 2,
      name: "Priya Sharma",
      rating: 4,
      comment: "Good quality gold jewellery. The design is exactly as shown in pictures.",
      date: "2024-01-10",
      helpful: 8
    },
    {
      id: 3,
      name: "Amit Patel",
      rating: 5,
      comment: "Best wholesale prices I've found. Will definitely order again.",
      date: "2024-01-05",
      helpful: 15
    }
  ];

  useEffect(() => {
    setReviews(sampleReviews);
  }, [productId]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // In production, submit to Supabase
    const review = {
      id: reviews.length + 1,
      ...newReview,
      date: new Date().toISOString().split('T')[0],
      helpful: 0
    };

    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, name: "", email: "", comment: "" });
    setShowReviewForm(false);
    setIsSubmitting(false);
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "0";

  const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    percentage: reviews.length > 0 
      ? (reviews.filter(r => r.rating === star).length / reviews.length) * 100 
      : 0
  }));

  return (
    <div className="max-w-4xl mx-auto px-5 lg:px-10 py-12">
      <div className="bg-white bg-[#0F0A06] rounded-3xl border border-[#E8D8B8] border-[#333333] p-8 shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-3xl text-[#2D2219] text-[#F3EAD8]">Customer Reviews</h2>
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="btn-gold bg-[#C9A84C] text-[#0F0A06] px-6 py-3 rounded-full text-sm font-semibold"
          >
            Write a Review
          </button>
        </div>

        {/* Rating Summary */}
        <div className="grid md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-[#E8D8B8] border-[#333333]">
          <div className="text-center">
            <div className="text-5xl font-serif text-[#C9A84C] mb-2">{averageRating}</div>
            <div className="flex justify-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 ${
                    star <= Math.round(averageRating)
                      ? "fill-[#C9A84C] text-[#C9A84C]"
                      : "text-[#E8D8B8]"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-[#7A6650] text-[#A89D8B]">{reviews.length} reviews</p>
          </div>

          <div className="space-y-2">
            {ratingDistribution.map(({ star, count, percentage }) => (
              <div key={star} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-16">
                  <span className="text-sm font-semibold text-[#2D2219] text-[#F3EAD8]">{star}</span>
                  <Star className="w-4 h-4 fill-[#C9A84C] text-[#C9A84C]" />
                </div>
                <div className="flex-1 h-2 bg-[#E8D8B8] bg-[#333333] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C9A84C] rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-[#7A6650] text-[#A89D8B] w-8">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review Form */}
        {showReviewForm && (
          <div className="mb-8 pb-8 border-b border-[#E8D8B8] border-[#333333]">
            <h3 className="font-serif text-xl text-[#2D2219] text-[#F3EAD8] mb-4">Write Your Review</h3>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9A8870] text-[#A89D8B] font-sans font-semibold mb-2">
                  Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating: star })}
                      className={`p-2 rounded-lg transition-all ${
                        newReview.rating >= star
                          ? "bg-[#C9A84C] text-white"
                          : "bg-[#E8D8B8] text-[#9A8870]"
                      }`}
                    >
                      <Star className="w-6 h-6 fill-current" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A8870] text-[#A89D8B] font-sans font-semibold mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8D8B8] border-[#333333] rounded-xl text-sm font-sans text-[#2D2219] text-[#F3EAD8] focus:outline-none focus:border-[#C9A84C] bg-[#1A1511]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A8870] text-[#A89D8B] font-sans font-semibold mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={newReview.email}
                    onChange={(e) => setNewReview({ ...newReview, email: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8D8B8] border-[#333333] rounded-xl text-sm font-sans text-[#2D2219] text-[#F3EAD8] focus:outline-none focus:border-[#C9A84C] bg-[#1A1511]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#9A8870] text-[#A89D8B] font-sans font-semibold mb-2">
                  Review
                </label>
                <textarea
                  required
                  rows={4}
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E8D8B8] border-[#333333] rounded-xl text-sm font-sans text-[#2D2219] text-[#F3EAD8] focus:outline-none focus:border-[#C9A84C] resize-none bg-[#1A1511]"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-gold px-6 py-3 rounded-full text-sm font-semibold disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Submit Review"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="border border-[#E8D8B8] border-[#333333] text-[#2D2219] text-[#F3EAD8] px-6 py-3 rounded-full text-sm font-semibold hover:border-[#C9A84C]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Reviews List */}
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b border-[#F0E6D0] border-[#333333] pb-6 last:border-0">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-[#2D2219] text-[#F3EAD8]">{review.name}</span>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating
                              ? "fill-[#C9A84C] text-[#C9A84C]"
                              : "text-[#E8D8B8]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-[#9A8870] text-[#A89D8B]">{review.date}</span>
                </div>
                <span className="text-xs bg-[#FCF8F3] bg-[#1A1511] text-[#C9A84C] px-3 py-1 rounded-full font-semibold">
                  Verified Purchase
                </span>
              </div>
              <p className="text-sm text-[#2D2219] text-[#F3EAD8] leading-relaxed mb-3">{review.comment}</p>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 text-xs text-[#7A6650] text-[#A89D8B] hover:text-[#C9A84C] transition-colors">
                  <ThumbsUp size={14} />
                  Helpful ({review.helpful})
                </button>
                <button className="text-xs text-[#7A6650] text-[#A89D8B] hover:text-[#C9A84C] transition-colors">
                  Report
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
