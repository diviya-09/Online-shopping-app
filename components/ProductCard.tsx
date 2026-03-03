'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Product } from '@/types';
import { useState } from 'react';
import { useSession } from 'next-auth/react';

interface ProductCardProps {
  product: Product;
  onAddToWishlist?: (productId: string) => void;
  isInWishlist?: boolean;
}

export default function ProductCard({
  product,
  onAddToWishlist,
  isInWishlist = false,
}: ProductCardProps) {
  const { data: session } = useSession();
  const [isWishlisted, setIsWishlisted] = useState(isInWishlist);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!session) {
      return;
    }

    try {
      if (isWishlisted) {
        await fetch('/api/wishlist', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ productId: product._id }),
        });
        setIsWishlisted(false);
        onAddToWishlist?.(product._id!);
      } else {
        await fetch('/api/wishlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ productId: product._id }),
        });
        setIsWishlisted(true);
        onAddToWishlist?.(product._id!);
      }
    } catch (error) {
      console.error('Failed to update wishlist:', error);
    }
  };

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : 0;

  return (
    <Link href={`/products/${product._id}`}>
      <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 bg-white rounded-xl">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100">
          {product.images && product.images[0] ? (
            <>
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className={`object-cover group-hover:scale-110 transition-transform duration-500 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                onLoadingComplete={() => setImageLoaded(true)}
              />
              {!imageLoaded && (
                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse" />
              )}
            </>
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
              <div className="text-center">
                <ShoppingCart className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                <span className="text-gray-400 text-sm">No Image</span>
              </div>
            </div>
          )}
          
          {/* Overlay on Hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
              -{discount}%
            </div>
          )}

          {/* Wishlist Button */}
          {session && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-3 right-3 bg-white shadow-lg hover:bg-white hover:scale-110 transition-all duration-200 rounded-full h-10 w-10"
              onClick={handleWishlist}
            >
              <Heart
                className={`h-5 w-5 transition-all ${
                  isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'
                }`}
              />
            </Button>
          )}

          {/* Stock Status */}
          {product.stock && product.stock > 0 && (
            <div className="absolute bottom-3 left-3 bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
              In Stock
            </div>
          )}
        </div>

        {/* Content Container */}
        <CardContent className="p-5 space-y-3">
          {/* Brand */}
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            {product.brand || 'Junu\'s World'}
          </p>

          {/* Product Name */}
          <h3 className="font-semibold text-base text-gray-900 line-clamp-2 group-hover:text-purple-600 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          {product.rating && product.rating > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < Math.floor(product.rating || 0)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-600 font-medium">
                {product.rating.toFixed(1)} ({product.reviews || 0})
              </span>
            </div>
          )}

          {/* Price Section */}
          <div className="flex items-center gap-2 pt-2 border-t border-gray-200">
            <span className="text-xl font-bold text-gray-900">₹{product.price}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-gray-400 line-through">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          {/* Sizes Preview */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="flex gap-1 flex-wrap pt-2">
              {product.sizes.slice(0, 3).map((size) => (
                <span key={size} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                  {size}
                </span>
              ))}
              {product.sizes.length > 3 && (
                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                  +{product.sizes.length - 3}
                </span>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}

