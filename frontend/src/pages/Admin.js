import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import axios from 'axios';
import { Plus, Edit, Trash2, Package, ShoppingBag, DollarSign, TrendingUp, Users, Box, CheckCircle, Clock, Truck, Eye } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Admin = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    pendingOrders: 0
  });
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderDialogOpen, setOrderDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'laptop',
    images: '',
    specs: '',
    stock: '',
    featured: false,
  });
  
  const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [productsRes, ordersRes] = await Promise.all([
        axios.get(`${API}/products`),
        axios.get(`${API}/admin/orders`)
      ]);
      
      setProducts(productsRes.data);
      setOrders(ordersRes.data);
      
      // Calculate stats
      const totalRevenue = ordersRes.data.reduce((sum, order) => sum + order.total, 0);
      const pendingOrders = ordersRes.data.filter(order => order.status === 'pending').length;
      
      setStats({
        totalRevenue,
        totalOrders: ordersRes.data.length,
        totalProducts: productsRes.data.length,
        pendingOrders
      });
    } catch (error) {
      console.error('Failed to fetch data', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const data = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        category: formData.category,
        images: formData.images.split(',').map(img => img.trim()).filter(Boolean),
        specs: formData.specs ? JSON.parse(formData.specs) : {},
        stock: parseInt(formData.stock),
        featured: formData.featured,
      };

      if (editingProduct) {
        await axios.put(`${API}/products/${editingProduct.id}`, data);
        toast.success('Product updated successfully');
      } else {
        await axios.post(`${API}/products`, data);
        toast.success('Product created successfully');
      }

      setDialogOpen(false);
      resetForm();
      fetchData();
    } catch (error) {
      console.error('Failed to save product', error);
      toast.error(error.response?.data?.detail || 'Failed to save product');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category: product.category,
      images: product.images.join(', '),
      specs: JSON.stringify(product.specs, null, 2),
      stock: product.stock.toString(),
      featured: product.featured,
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await axios.delete(`${API}/products/${id}`);
      toast.success('Product deleted successfully');
      fetchData();
    } catch (error) {
      console.error('Failed to delete product', error);
      toast.error('Failed to delete product');
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      // Mock status update - in real app would be an API call
      toast.success(`Order status updated to ${newStatus}`);
      setOrderDialogOpen(false);
      fetchData();
    } catch (error) {
      console.error('Failed to update order status', error);
      toast.error('Failed to update order status');
    }
  };

  const resetForm = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      category: 'laptop',
      images: '',
      specs: '',
      stock: '',
      featured: false,
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-400 bg-yellow-400/10';
      case 'processing': return 'text-blue-400 bg-blue-400/10';
      case 'shipped': return 'text-purple-400 bg-purple-400/10';
      case 'delivered': return 'text-green-400 bg-green-400/10';
      default: return 'text-slate-400 bg-slate-400/10';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'processing': return <Package className="w-4 h-4" />;
      case 'shipped': return <Truck className="w-4 h-4" />;
      case 'delivered': return <CheckCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  if (!user || user.role !== 'admin') return null;

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - TechViz</title>
      </Helmet>

      <div className="min-h-screen bg-slate-950 pt-28 pb-12" data-testid="admin-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              Admin <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Dashboard</span>
            </h1>
            <p className="text-slate-400">Manage your e-commerce platform</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
            </div>
          ) : (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-testid="stats-cards">
                <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-cyan-400" />
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-400" />
                  </div>
                  <h3 className="text-slate-400 text-sm mb-1">Total Revenue</h3>
                  <p className="text-3xl font-bold text-white" data-testid="total-revenue">${stats.totalRevenue.toFixed(2)}</p>
                </div>

                <div className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 border border-purple-500/30 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                      <ShoppingBag className="w-6 h-6 text-purple-400" />
                    </div>
                  </div>
                  <h3 className="text-slate-400 text-sm mb-1">Total Orders</h3>
                  <p className="text-3xl font-bold text-white" data-testid="total-orders">{stats.totalOrders}</p>
                </div>

                <div className="bg-gradient-to-br from-blue-500/10 to-cyan-600/10 border border-blue-500/30 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                      <Box className="w-6 h-6 text-blue-400" />
                    </div>
                  </div>
                  <h3 className="text-slate-400 text-sm mb-1">Total Products</h3>
                  <p className="text-3xl font-bold text-white" data-testid="total-products">{stats.totalProducts}</p>
                </div>

                <div className="bg-gradient-to-br from-yellow-500/10 to-orange-600/10 border border-yellow-500/30 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                      <Clock className="w-6 h-6 text-yellow-400" />
                    </div>
                  </div>
                  <h3 className="text-slate-400 text-sm mb-1">Pending Orders</h3>
                  <p className="text-3xl font-bold text-white" data-testid="pending-orders">{stats.pendingOrders}</p>
                </div>
              </div>

              {/* Tabs for Products & Orders */}
              <Tabs defaultValue="products" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-8 bg-slate-900 border border-slate-700">
                  <TabsTrigger value="products" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
                    <Package className="w-4 h-4 mr-2" />
                    Products Management
                  </TabsTrigger>
                  <TabsTrigger value="orders" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Orders Management
                  </TabsTrigger>
                </TabsList>

                {/* Products Tab */}
                <TabsContent value="products">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-white">Products</h2>
                    <Dialog open={dialogOpen} onOpenChange={(open) => {
                      setDialogOpen(open);
                      if (!open) resetForm();
                    }}>
                      <DialogTrigger asChild>
                        <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white" data-testid="add-product-button">
                          <Plus className="w-4 h-4 mr-2" />
                          Add Product
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border-slate-700 text-white">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-bold text-white">
                            {editingProduct ? 'Edit Product' : 'Add New Product'}
                          </DialogTitle>
                        </DialogHeader>

                        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                          <div>
                            <Label className="text-white">Product Name</Label>
                            <Input
                              className="bg-slate-800 border-slate-700 text-white"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              required
                              data-testid="product-name-input"
                            />
                          </div>

                          <div>
                            <Label className="text-white">Description</Label>
                            <Textarea
                              className="bg-slate-800 border-slate-700 text-white"
                              value={formData.description}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              required
                              data-testid="product-description-input"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label className="text-white">Price ($)</Label>
                              <Input
                                type="number"
                                step="0.01"
                                className="bg-slate-800 border-slate-700 text-white"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                required
                                data-testid="product-price-input"
                              />
                            </div>

                            <div>
                              <Label className="text-white">Category</Label>
                              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                                <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-slate-800 border-slate-700">
                                  <SelectItem value="laptop">Laptop</SelectItem>
                                  <SelectItem value="mobile">Mobile</SelectItem>
                                  <SelectItem value="tablet">Tablet</SelectItem>
                                  <SelectItem value="accessory">Accessory</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <div>
                            <Label className="text-white">Images (comma-separated URLs)</Label>
                            <Textarea
                              className="bg-slate-800 border-slate-700 text-white"
                              placeholder="https://image1.jpg, https://image2.jpg"
                              value={formData.images}
                              onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                              required
                              data-testid="product-images-input"
                            />
                          </div>

                          <div>
                            <Label className="text-white">Specifications (JSON format)</Label>
                            <Textarea
                              className="bg-slate-800 border-slate-700 text-white font-mono text-sm"
                              placeholder='{"processor": "Intel i7", "ram": "16GB"}'
                              value={formData.specs}
                              onChange={(e) => setFormData({ ...formData, specs: e.target.value })}
                              rows={4}
                              data-testid="product-specs-input"
                            />
                          </div>

                          <div>
                            <Label className="text-white">Stock Quantity</Label>
                            <Input
                              type="number"
                              className="bg-slate-800 border-slate-700 text-white"
                              value={formData.stock}
                              onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                              required
                              data-testid="product-stock-input"
                            />
                          </div>

                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              id="featured"
                              checked={formData.featured}
                              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                              className="w-4 h-4"
                              data-testid="product-featured-checkbox"
                            />
                            <Label htmlFor="featured" className="text-white cursor-pointer">Featured Product</Label>
                          </div>

                          <div className="flex gap-3 pt-4">
                            <Button
                              type="submit"
                              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
                              data-testid="save-product-button"
                            >
                              {editingProduct ? 'Update Product' : 'Create Product'}
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              className="border-slate-700 text-slate-300"
                              onClick={() => {
                                setDialogOpen(false);
                                resetForm();
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {products.length > 0 ? (
                    <div className="grid gap-6" data-testid="products-list">
                      {products.map((product) => (
                        <div
                          key={product.id}
                          className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 border border-slate-700/50"
                          data-testid={`admin-product-${product.id}`}
                        >
                          <div className="flex gap-6">
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-32 h-32 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h3 className="text-2xl font-bold text-white">{product.name}</h3>
                                  <span className="text-cyan-400 text-sm uppercase">{product.category}</span>
                                  {product.featured && (
                                    <span className="ml-2 text-yellow-400 text-sm">★ Featured</span>
                                  )}
                                </div>
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
                                    onClick={() => handleEdit(product)}
                                    data-testid={`edit-product-${product.id}`}
                                  >
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                                    onClick={() => handleDelete(product.id)}
                                    data-testid={`delete-product-${product.id}`}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                              <p className="text-slate-400 mb-4">{product.description}</p>
                              <div className="flex gap-6 text-sm">
                                <div>
                                  <span className="text-slate-500">Price:</span>
                                  <span className="text-white font-bold ml-2">${product.price}</span>
                                </div>
                                <div>
                                  <span className="text-slate-500">Stock:</span>
                                  <span className="text-white font-bold ml-2">{product.stock}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-20">
                      <Package className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-400">No products yet. Add your first product!</p>
                    </div>
                  )}
                </TabsContent>

                {/* Orders Tab */}
                <TabsContent value="orders">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-white">Orders</h2>
                  </div>

                  {orders.length > 0 ? (
                    <div className="space-y-4" data-testid="orders-list">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 border border-slate-700/50"
                          data-testid={`order-${order.id}`}
                        >
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-xl font-bold text-white mb-1">Order #{order.id.slice(0, 8)}</h3>
                              <p className="text-slate-400 text-sm">
                                {new Date(order.created_at).toLocaleDateString('en-US', { 
                                  year: 'numeric', 
                                  month: 'long', 
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 ${getStatusColor(order.status)}`}>
                                {getStatusIcon(order.status)}
                                {order.status.toUpperCase()}
                              </span>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
                                onClick={() => {
                                  setSelectedOrder(order);
                                  setOrderDialogOpen(true);
                                }}
                                data-testid={`view-order-${order.id}`}
                              >
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </Button>
                            </div>
                          </div>

                          <div className="grid md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-white font-semibold mb-2">Items ({order.items.length})</h4>
                              <div className="space-y-2">
                                {order.items.map((item, idx) => (
                                  <div key={idx} className="flex justify-between text-sm">
                                    <span className="text-slate-300">{item.name} x {item.quantity}</span>
                                    <span className="text-white font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4 className="text-white font-semibold mb-2">Shipping Address</h4>
                              <div className="text-slate-300 text-sm space-y-1">
                                <p>{order.shipping_address.name}</p>
                                <p>{order.shipping_address.address}</p>
                                <p>{order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.zip_code}</p>
                                <p>{order.shipping_address.phone}</p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 pt-4 border-t border-slate-700/50 flex justify-between items-center">
                            <span className="text-slate-400">Total Amount</span>
                            <span className="text-2xl font-bold text-white">${order.total.toFixed(2)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-20">
                      <ShoppingBag className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-400">No orders yet</p>
                    </div>
                  )}
                </TabsContent>
              </Tabs>

              {/* Order Details Dialog */}
              <Dialog open={orderDialogOpen} onOpenChange={setOrderDialogOpen}>
                <DialogContent className="max-w-2xl bg-slate-900 border-slate-700 text-white">
                  {selectedOrder && (
                    <>
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-bold text-white">
                          Order Details #{selectedOrder.id.slice(0, 8)}
                        </DialogTitle>
                      </DialogHeader>

                      <div className="space-y-6 mt-4">
                        <div>
                          <h3 className="text-white font-semibold mb-3">Update Order Status</h3>
                          <div className="grid grid-cols-2 gap-3">
                            {['pending', 'processing', 'shipped', 'delivered'].map((status) => (
                              <Button
                                key={status}
                                variant={selectedOrder.status === status ? 'default' : 'outline'}
                                className={
                                  selectedOrder.status === status
                                    ? 'bg-cyan-500 hover:bg-cyan-600 text-white'
                                    : 'border-slate-700 text-slate-300 hover:bg-slate-800'
                                }
                                onClick={() => handleUpdateOrderStatus(selectedOrder.id, status)}
                              >
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                              </Button>
                            ))}
                          </div>
                        </div>

                        <div className="bg-slate-800/50 rounded-xl p-4">
                          <h3 className="text-white font-semibold mb-3">Order Items</h3>
                          <div className="space-y-3">
                            {selectedOrder.items.map((item, idx) => (
                              <div key={idx} className="flex items-center gap-4 pb-3 border-b border-slate-700/50 last:border-0">
                                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                                <div className="flex-1">
                                  <p className="text-white font-medium">{item.name}</p>
                                  <p className="text-slate-400 text-sm">Quantity: {item.quantity}</p>
                                </div>
                                <span className="text-white font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-slate-800/50 rounded-xl p-4">
                          <h3 className="text-white font-semibold mb-3">Shipping Information</h3>
                          <div className="text-slate-300 space-y-1">
                            <p className="font-medium">{selectedOrder.shipping_address.name}</p>
                            <p>{selectedOrder.shipping_address.address}</p>
                            <p>{selectedOrder.shipping_address.city}, {selectedOrder.shipping_address.state} {selectedOrder.shipping_address.zip_code}</p>
                            <p>Phone: {selectedOrder.shipping_address.phone}</p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </DialogContent>
              </Dialog>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Admin;