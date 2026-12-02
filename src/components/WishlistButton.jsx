"use client";

import { useWishlist } from "@/contexts/WishlistContext";
import { Heart, HeartOff } from "lucide-react";

export default function WishlistButton({ product }) {
  const wishlist = useWishlist();
  const inWishlist = wishlist.isInWishlist(product.id);

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (inWishlist) {
      wishlist.removeFromWishlist(product.id);
    } else {
      wishlist.addToWishlist(product);
    }
  };

  return (
    <button
      onClick={handleToggleWishlist}
      className={`absolute top-3 right-3 z-20 p-2 rounded-full transition-all duration-300 ${
          inWishlist
            ? "bg-[#C9A84C] text-[#0F0A06] shadow-lg"
            : "bg-[#1A1511]/90 text-[#A89D8B] hover:bg-[#1A1511] hover:text-[#C9A84C] shadow-md"
        }`}
      title={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
    >
      {inWishlist ? <HeartOff size={18} /> : <Heart size={18} />}
    </button>
  );
}
