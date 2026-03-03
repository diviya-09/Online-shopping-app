'use client';

import { Product } from '@/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onWishlistChange?: (productId: string) => void;
  wishlistProducts?: string[];
}

export default function ProductGrid({
  products,
  onWishlistChange,
  wishlistProducts = [],
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
          <span className="text-2xl">📦</span>
        </div>
        <p className="text-gray-500 text-lg font-medium">No products found</p>
        <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or browse our categories</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product._id}
          product={product}
          onAddToWishlist={onWishlistChange}
          isInWishlist={wishlistProducts.includes(product._id || '')}
        />
      ))}
    </div>
  );
}


