import React, { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react'; // Tambahkan Link, Head, usePage
import {
  Package, ShoppingBag, DollarSign, TrendingUp, Plus, Search, MoreVertical, Edit, Trash2, Eye, LogOut, Home, Store
} from 'lucide-react';

// Perbaikan Alias Import
import { Button } from '@/Components/ui/button'; 
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/Components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/Components/ui/dropdown-menu';
import { PageProps } from '@/types'; // Import PageProps

// --- MOCK DATA REMAINS THE SAME ---
// (Ini nantinya akan diganti dengan data dari VendorController)
const stats = {
  totalSales: 45780000,
  pendingOrders: 12,
  totalProducts: 48,
  monthlyGrowth: 24,
};

const recentOrders = [
  { id: 'ORD-1234', customer: 'Sarah Johnson', date: '2025-12-06', total: 1299000, status: 'pending' },
  { id: 'ORD-1233', customer: 'Michael Chen', date: '2025-12-06', total: 899000, status: 'ready' },
  { id: 'ORD-1232', customer: 'Emma Davis', date: '2025-12-05', total: 2450000, status: 'shipped' },
  { id: 'ORD-1231', customer: 'James Wilson', date: '2025-12-05', total: 675000, status: 'delivered' },
];

const products = [
  { id: 1, name: 'Premium Silk Blouse', image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e', price: 899000, stock: 15, sold: 124, status: 'active' },
  { id: 2, name: 'Elegant Evening Dress', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae', price: 1299000, stock: 8, sold: 89, status: 'active' },
  { id: 3, name: 'Traditional Batik Shirt', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf', price: 675000, stock: 0, sold: 156, status: 'out_of_stock' },
];
// --- END MOCK DATA ---


const getStatusBadge = (status: string) => {
  const statusConfig: Record<string, { label: string; className: string }> = {
    pending: { label: 'Pending', className: 'bg-orange-100 text-orange-700' },
    ready: { label: 'Ready to Ship', className: 'bg-red-100 text-red-700' },
    shipped: { label: 'Shipped', className: 'bg-blue-100 text-blue-700' },
    delivered: { label: 'Delivered', className: 'bg-green-100 text-green-700' },
    active: { label: 'Active', className: 'bg-green-100 text-green-700' },
    out_of_stock: { label: 'Out of Stock', className: 'bg-gray-100 text-gray-700' },
  };

  const config = statusConfig[status] || statusConfig.pending;
  return <Badge className={config.className}>{config.label}</Badge>;
};


// Mengganti export function VendorDashboard menjadi default export
export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders'>(
    'overview'
  );

  // Ambil data user dari Inertia props
  const { auth } = usePage<PageProps>().props;
  const vendorName = auth?.user?.nama || 'Vendor';


  return (
    <div className="min-h-screen bg-gray-50">
      <Head title="Vendor Dashboard" /> {/* Tambahkan Inertia Head */}
      <div className="flex">
        
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r min-h-screen sticky top-0 flex flex-col justify-between">
          <div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-red-600">
                    <Store className="w-5 h-5 inline mr-1 -mt-1" /> V-Portal
                </h2>
                {/* Link ke Home Page */}
                <Link href={route('home')} className="text-gray-400 hover:text-red-600 transition" title="Kembali ke Marketplace">
                    <Home className="w-5 h-5" />
                </Link>
              </div>
              <p className="text-sm text-gray-500 mb-6">Welcome, {vendorName}!</p>
              
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'overview'
                      ? 'bg-red-50 text-red-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <TrendingUp className="w-5 h-5" />
                  Dashboard
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'products'
                      ? 'bg-red-50 text-red-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Package className="w-5 h-5" />
                  Products
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'orders'
                      ? 'bg-red-50 text-red-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <ShoppingBag className="w-5 h-5" />
                  Orders
                </button>
              </nav>
            </div>
          </div>
          
          {/* Logout Section */}
          <div className="p-6 border-t">
            <Link href={route('logout')} method="post" as="button" className="w-full text-left text-gray-500 hover:text-red-600 flex items-center gap-3">
                <LogOut className="w-5 h-5" />
                Log out
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
                <p className="text-gray-600">Welcome back! Here's your store performance.</p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg border">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-red-600" />
                    </div>
                  </div>
                  <p className="text-2xl text-red-600 mb-1 font-bold">
                    Rp {stats.totalSales.toLocaleString('id-ID')}
                  </p>
                  <p className="text-sm text-gray-600">Total Sales</p>
                </div>

                <div className="bg-white p-6 rounded-lg border">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
                      <ShoppingBag className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                  <p className="text-2xl mb-1 font-bold">{stats.pendingOrders}</p>
                  <p className="text-sm text-gray-600">Orders Pending</p>
                </div>

                <div className="bg-white p-6 rounded-lg border">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                      <Package className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <p className="text-2xl mb-1 font-bold">{stats.totalProducts}</p>
                  <p className="text-sm text-gray-600">Total Products</p>
                </div>

                <div className="bg-white p-6 rounded-lg border">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                  <p className="text-2xl mb-1 font-bold">+{stats.monthlyGrowth}%</p>
                  <p className="text-sm text-gray-600">Monthly Growth</p>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-lg border">
                <div className="p-6 border-b">
                  <h2 className="text-xl font-semibold">Recent Incoming Orders</h2>
                </div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Customer Name</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentOrders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">{order.id}</TableCell>
                          <TableCell>{order.customer}</TableCell>
                          <TableCell>{order.date}</TableCell>
                          <TableCell className="text-red-600 font-medium">
                            Rp {order.total.toLocaleString('id-ID')}
                          </TableCell>
                          <TableCell>{getStatusBadge(order.status)}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Package className="w-4 h-4 mr-2" />
                                  Mark Ready to Ship
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">My Products</h1>
                  <p className="text-gray-600">Manage your product catalog</p>
                </div>
                
                {/* Link Inertia untuk Tambah Produk */}
                <Link href={route('products.create')}>
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    <Plus className="w-5 h-5 mr-2" />
                    Add New Product
                  </Button>
                </Link>
              </div>

              {/* Search Bar */}
              <div className="mb-6">
                <div className="relative max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input placeholder="Search products..." className="pl-10" />
                </div>
              </div>

              {/* Products Table */}
              <div className="bg-white rounded-lg border">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead>Sold</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {products.map((product) => (
                        <TableRow key={product.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-12 h-12 object-cover rounded"
                              />
                              <span className="font-medium">{product.name}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-red-600 font-medium">
                            Rp {product.price.toLocaleString('id-ID')}
                          </TableCell>
                          <TableCell>
                            <span
                              className={
                                product.stock === 0 ? 'text-red-600 font-medium' : 'text-gray-700'
                              }
                            >
                              {product.stock}
                            </span>
                          </TableCell>
                          <TableCell>{product.sold}</TableCell>
                          <TableCell>{getStatusBadge(product.status)}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-600">
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </>
          )}

          {/* Orders Tab (Sama dengan Recent Orders di Overview) */}
          {activeTab === 'orders' && (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Order Management</h1>
                <p className="text-gray-600">
                  Track and manage all your incoming orders
                </p>
              </div>

              <div className="bg-white rounded-lg border">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Customer Name</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentOrders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">{order.id}</TableCell>
                          <TableCell>{order.customer}</TableCell>
                          <TableCell>{order.date}</TableCell>
                          <TableCell className="text-red-600 font-medium">
                            Rp {order.total.toLocaleString('id-ID')}
                          </TableCell>
                          <TableCell>{getStatusBadge(order.status)}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Package className="w-4 h-4 mr-2" />
                                  Mark Ready to Ship
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}