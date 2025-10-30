import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Filter, X } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [showFilters, setShowFilters] = useState(false);
  
  const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

  const categories = [
    { value: '', label: 'All Products' },
    { value: 'laptop', label: 'Laptops' },
    { value: 'mobile', label: 'Mobiles' },
    { value: 'tablet', label: 'Tablets' },
    { value: 'accessory', label: 'Accessories' },
  ];

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = selectedCategory ? `?category=${selectedCategory}` : '';
      const response = await axios.get(`${API}/products${params}`);
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to fetch products', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  return (
    <>
      <Helmet>
        <title>Products - TechViz | Premium Tech Products</title>
        <meta name="description" content="Browse our collection of premium laptops, mobiles, tablets, and accessories. Shop the latest tech products at TechViz." />
      </Helmet>

      <div className="min-h-screen bg-slate-950 pt-28 pb-12" data-testid="products-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Products</span>
            </h1>
            <p className="text-slate-400 text-lg">Discover our collection of premium technology products</p>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold text-lg">Filter by Category</h3>
              <Button
                variant="outline"
                size="sm"
                className="md:hidden border-cyan-500/50 text-cyan-400"
                onClick={() => setShowFilters(!showFilters)}
                data-testid="filter-toggle"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>

            <div className={`${showFilters ? 'block' : 'hidden'} md:block`}>
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <Button
                    key={category.value}
                    variant={selectedCategory === category.value ? 'default' : 'outline'}
                    className={
                      selectedCategory === category.value
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                        : 'border-slate-700 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400'
                    }
                    onClick={() => handleCategoryChange(category.value)}
                    data-testid={`category-${category.value || 'all'}`}
                  >
                    {category.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" data-testid="products-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-slate-400 text-lg mb-4">No products found in this category</div>
              <Button
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
                onClick={() => handleCategoryChange('')}
              >
                View All Products
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Products;