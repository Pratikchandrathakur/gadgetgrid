import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { ShoppingCart, ArrowLeft, Package } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { Helmet } from 'react-helmet-async';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  
  const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Failed to fetch product', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }
    addToCart(product.id);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center pt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center pt-20">
        <div className="text-center">
          <Package className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Product Not Found</h2>
          <Button onClick={() => navigate('/products')} className="bg-gradient-to-r from-cyan-500 to-blue-600">
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{product.name} - TechViz</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="min-h-screen bg-slate-950 pt-28 pb-12" data-testid="product-detail-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Button
            variant="outline"
            className="mb-8 border-slate-700 text-slate-300 hover:border-cyan-500/50"
            onClick={() => navigate('/products')}
            data-testid="back-button"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Button>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Images */}
            <div>
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 mb-4 border border-slate-700/50">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-96 object-cover rounded-xl"
                  data-testid="product-main-image"
                />
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`bg-slate-800 rounded-lg p-2 border-2 transition-all ${
                        selectedImage === index
                          ? 'border-cyan-500'
                          : 'border-slate-700 hover:border-slate-600'
                      }`}
                      data-testid={`thumbnail-${index}`}
                    >
                      <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-20 object-cover rounded" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <span className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
                  {product.category}
                </span>
              </div>

              <h1 className="text-4xl font-bold text-white mb-4" data-testid="product-name">{product.name}</h1>

              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-5xl font-bold text-white" data-testid="product-price">${product.price}</span>
                {product.stock > 0 ? (
                  <span className="text-green-400 text-sm font-medium" data-testid="stock-status">
                    {product.stock} in stock
                  </span>
                ) : (
                  <span className="text-red-400 text-sm font-medium">Out of stock</span>
                )}
              </div>

              <p className="text-slate-300 text-lg mb-8 leading-relaxed" data-testid="product-description">
                {product.description}
              </p>

              <div className="flex gap-4 mb-8">
                <Button
                  size="lg"
                  className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  data-testid="add-to-cart-button"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
              </div>

              {/* Specifications */}
              {product.specs && Object.keys(product.specs).length > 0 && (
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700/50">
                  <h2 className="text-2xl font-bold text-white mb-6">Specifications</h2>
                  <div className="space-y-4" data-testid="product-specs">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between border-b border-slate-700/50 pb-3">
                        <span className="text-slate-400 font-medium capitalize">{key.replace(/_/g, ' ')}</span>
                        <span className="text-white font-semibold">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;