import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import axios from 'axios';
import { CreditCard, CheckCircle } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Checkout = () => {
  const { cart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    zip_code: '',
    phone: '',
  });
  
  const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

  if (!isAuthenticated) {
    navigate('/auth');
    return null;
  }

  if (!cart?.items?.length) {
    navigate('/cart');
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API}/orders`, {
        items: cart.items,
        total: cart.total,
        shipping_address: formData,
      });
      setOrderComplete(true);
      toast.success('Order placed successfully!');
    } catch (error) {
      console.error('Failed to place order', error);
      toast.error('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (orderComplete) {
    return (
      <>
        <Helmet>
          <title>Order Complete - TechViz</title>
        </Helmet>
        <div className="min-h-screen bg-slate-950 flex items-center justify-center pt-20" data-testid="order-complete">
          <div className="text-center max-w-md">
            <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" />
            <h1 className="text-4xl font-bold text-white mb-4">Order Placed!</h1>
            <p className="text-slate-400 mb-8">
              Thank you for your purchase. Your order has been placed successfully and will be delivered soon.
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => navigate('/products')}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Checkout - TechViz</title>
        <meta name="description" content="Complete your purchase at TechViz." />
      </Helmet>

      <div className="min-h-screen bg-slate-950 pt-28 pb-12" data-testid="checkout-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-8">
            Checkout
          </h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Shipping Form */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-8 border border-slate-700/50">
                <h2 className="text-2xl font-bold text-white mb-6">Shipping Information</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-white mb-2 block">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      className="bg-slate-900/50 border-slate-700 text-white"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      data-testid="name-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="address" className="text-white mb-2 block">Address</Label>
                    <Input
                      id="address"
                      type="text"
                      className="bg-slate-900/50 border-slate-700 text-white"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                      data-testid="address-input"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city" className="text-white mb-2 block">City</Label>
                      <Input
                        id="city"
                        type="text"
                        className="bg-slate-900/50 border-slate-700 text-white"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                        data-testid="city-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="state" className="text-white mb-2 block">State</Label>
                      <Input
                        id="state"
                        type="text"
                        className="bg-slate-900/50 border-slate-700 text-white"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        required
                        data-testid="state-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="zip_code" className="text-white mb-2 block">ZIP Code</Label>
                      <Input
                        id="zip_code"
                        type="text"
                        className="bg-slate-900/50 border-slate-700 text-white"
                        value={formData.zip_code}
                        onChange={(e) => setFormData({ ...formData, zip_code: e.target.value })}
                        required
                        data-testid="zip-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-white mb-2 block">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        className="bg-slate-900/50 border-slate-700 text-white"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        data-testid="phone-input"
                      />
                    </div>
                  </div>

                  {/* Mock Payment */}
                  <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <CreditCard className="w-6 h-6 text-cyan-400" />
                      <h3 className="text-xl font-bold text-white">Payment Method</h3>
                    </div>
                    <p className="text-slate-400 text-sm">
                      This is a mock payment system. In production, you would integrate with a real payment gateway like Stripe.
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white py-6 text-lg"
                    disabled={loading}
                    data-testid="place-order-button"
                  >
                    {loading ? 'Processing...' : 'Place Order'}
                  </Button>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 border border-slate-700/50 sticky top-28">
                <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  {cart.items.map((item) => (
                    <div key={item.product_id} className="flex gap-3 pb-4 border-b border-slate-700/50">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <p className="text-white font-medium text-sm">{item.name}</p>
                        <p className="text-slate-400 text-sm">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-white font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal</span>
                    <span>${cart.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Shipping</span>
                    <span className="text-green-400">FREE</span>
                  </div>
                  <div className="border-t border-slate-700 pt-3 flex justify-between text-white text-xl font-bold">
                    <span>Total</span>
                    <span data-testid="order-total">${cart.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;