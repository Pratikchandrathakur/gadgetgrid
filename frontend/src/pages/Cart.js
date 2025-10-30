import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Cart = () => {
  const { cart, removeFromCart, updateCartItem, loading } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center pt-20" data-testid="cart-page">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Please Login</h2>
          <p className="text-slate-400 mb-6">You need to be logged in to view your cart</p>
          <Button
            onClick={() => navigate('/auth')}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
          >
            Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Shopping Cart - TechViz</title>
        <meta name="description" content="Review your shopping cart and proceed to checkout." />
      </Helmet>

      <div className="min-h-screen bg-slate-950 pt-28 pb-12" data-testid="cart-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-8">
            Shopping <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Cart</span>
          </h1>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
            </div>
          ) : cart?.items?.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4" data-testid="cart-items">
                {cart.items.map((item) => (
                  <div
                    key={item.product_id}
                    className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 border border-slate-700/50"
                    data-testid={`cart-item-${item.product_id}`}
                  >
                    <div className="flex gap-6">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-2">{item.name}</h3>
                        <p className="text-2xl font-bold text-cyan-400 mb-4">${item.price}</p>

                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-slate-700 text-white h-8 w-8 p-0"
                              onClick={() => updateCartItem(item.product_id, Math.max(1, item.quantity - 1))}
                              data-testid={`decrease-quantity-${item.product_id}`}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="text-white font-medium w-8 text-center" data-testid={`quantity-${item.product_id}`}>{item.quantity}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-slate-700 text-white h-8 w-8 p-0"
                              onClick={() => updateCartItem(item.product_id, item.quantity + 1)}
                              data-testid={`increase-quantity-${item.product_id}`}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>

                          <Button
                            size="sm"
                            variant="outline"
                            className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                            onClick={() => removeFromCart(item.product_id)}
                            data-testid={`remove-item-${item.product_id}`}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div>
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 border border-slate-700/50 sticky top-28">
                  <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-slate-400">
                      <span>Subtotal</span>
                      <span data-testid="subtotal">${cart.total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Shipping</span>
                      <span className="text-green-400">FREE</span>
                    </div>
                    <div className="border-t border-slate-700 pt-4 flex justify-between text-white text-xl font-bold">
                      <span>Total</span>
                      <span data-testid="total">${cart.total.toFixed(2)}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                    onClick={() => navigate('/checkout')}
                    data-testid="checkout-button"
                  >
                    Proceed to Checkout
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <ShoppingBag className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-4">Your cart is empty</h2>
              <p className="text-slate-400 mb-6">Start shopping to add items to your cart</p>
              <Button
                onClick={() => navigate('/products')}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                data-testid="shop-now-button"
              >
                Shop Now
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;