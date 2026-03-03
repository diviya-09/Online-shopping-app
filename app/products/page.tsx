'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductGrid from '@/components/ProductGrid';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Filter, X } from 'lucide-react';
import FilterSidebar from '@/components/FilterSidebar';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<string[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sort, setSort] = useState('newest');
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    pages: 0,
  });

  useEffect(() => {
    fetchProducts();
    fetchFilters();
  }, [searchParams, sort, pagination.page]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams(searchParams.toString());
      params.set('sort', sort);
      params.set('page', pagination.page.toString());
      params.set('limit', pagination.limit.toString());

      const res = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();
      setProducts(data.products || []);
      setPagination(prev => ({
        ...prev,
        ...data.pagination,
      }));
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFilters = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      const allProducts = data.products || [];
      const uniqueCategories = [...new Set(allProducts.map((p: Product) => p.category))] as string[];
      const uniqueBrands = [...new Set(allProducts.map((p: Product) => p.brand))] as string[];
      setCategories(uniqueCategories);
      setBrands(uniqueBrands);
    } catch (error) {
      console.error('Failed to fetch filters:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => setFilterOpen(true)}
            className="md:hidden"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-md border border-input bg-background px-3 py-2"
          >
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="popularity">Popularity</option>
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Desktop Filters */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <div className="sticky top-20 space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={searchParams.get('category') || ''}
                onChange={(e) => {
                  const params = new URLSearchParams(searchParams.toString());
                  if (e.target.value) {
                    params.set('category', e.target.value);
                  } else {
                    params.delete('category');
                  }
                  window.location.href = `/products?${params.toString()}`;
                }}
                className="w-full rounded-md border border-input bg-background px-3 py-2"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Brand</label>
              <select
                value={searchParams.get('brand') || ''}
                onChange={(e) => {
                  const params = new URLSearchParams(searchParams.toString());
                  if (e.target.value) {
                    params.set('brand', e.target.value);
                  } else {
                    params.delete('brand');
                  }
                  window.location.href = `/products?${params.toString()}`;
                }}
                className="w-full rounded-md border border-input bg-background px-3 py-2"
              >
                <option value="">All Brands</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Price Range</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="w-full rounded-md border border-input bg-background px-3 py-2"
                  defaultValue={searchParams.get('minPrice') || ''}
                  onBlur={(e) => {
                    const params = new URLSearchParams(searchParams.toString());
                    if (e.target.value) {
                      params.set('minPrice', e.target.value);
                    } else {
                      params.delete('minPrice');
                    }
                    window.location.href = `/products?${params.toString()}`;
                  }}
                />
                <input
                  type="number"
                  placeholder="Max"
                  className="w-full rounded-md border border-input bg-background px-3 py-2"
                  defaultValue={searchParams.get('maxPrice') || ''}
                  onBlur={(e) => {
                    const params = new URLSearchParams(searchParams.toString());
                    if (e.target.value) {
                      params.set('maxPrice', e.target.value);
                    } else {
                      params.delete('maxPrice');
                    }
                    window.location.href = `/products?${params.toString()}`;
                  }}
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1">
          {loading ? (
            <div className="text-center py-12">
              <p>Loading products...</p>
            </div>
          ) : (
            <>
              <ProductGrid products={products} />
              {pagination.pages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  <Button
                    variant="outline"
                    disabled={pagination.page === 1}
                    onClick={() => {
                      setPagination({ ...pagination, page: pagination.page - 1 });
                    }}
                  >
                    Previous
                  </Button>
                  <span className="flex items-center px-4">
                    Page {pagination.page} of {pagination.pages}
                  </span>
                  <Button
                    variant="outline"
                    disabled={pagination.page === pagination.pages}
                    onClick={() => {
                      setPagination({ ...pagination, page: pagination.page + 1 });
                    }}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <FilterSidebar
        categories={categories}
        brands={brands}
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
      />
    </div>
  );
}

