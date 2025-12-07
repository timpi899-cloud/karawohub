import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Plus,
  Search,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  LogOut,
  Store,
  Menu,
  X
} from 'lucide-react';

// Import UI Components (Pastikan sudah ada di folder Components/ui)
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/Components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/Components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/Components/ui/avatar';

// Tipe Data untuk Props (Nanti diisi dari Laravel)
interface Order {
  id: string;
  customer: string;
  date: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
}

interface DashboardStats {
  totalSales: number;
  pendingOrders: number;
  totalProducts: number;
  monthlyGrowth: number;
}

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders'>('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // --- MOCK DATA (Simulasi data dari Database) ---
  const vendorInfo = {
    name: 'Karawo Artisan Collection',
    owner: 'Budi Santoso',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200',
  };

  const stats: DashboardStats = {
    totalSales: 45780000,
    pendingOrders: 12,
    totalProducts: 48,
    monthlyGrowth: 24,
  };

  const recentOrders: Order[] = [
    { id: 'ORD-1234', customer: 'Sarah Johnson', date: '2025-12-06', total: 1299000, status: 'pending' },
    { id: 'ORD-1233', customer: 'Michael Chen', date: '2025-12-05', total: 450000, status: 'processing' },
    { id: 'ORD-1232', customer: 'Emma Davis', date: '2025-12-05', total: 890000, status: 'shipped' },
    { id: 'ORD-1231', customer: 'Ahmad Rizky', date: '2025-12-04', total: 250000, status: 'delivered' },
    { id: 'ORD-1230', customer: 'Siti Aminah', date: '2025-12-03', total: 1500000, status: 'cancelled' },
  ];
  // ------------------------------------------------

  // Helper untuk Badge Status
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending': return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200 border-none">Pending</Badge>;
      case 'processing': return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-none">Processing</Badge>;
      case 'shipped': return <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200 border-none">Shipped</Badge>;
      case 'delivered': return <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none">Delivered</Badge>;
      case 'cancelled': return <Badge className="bg-red-100 text-red-700 hover:bg-red-200 border-none">Cancelled</Badge>;
      default: return <Badge variant="outline">Unknown</Badge>;
    }
  };

  // Helper Format Rupiah
  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      <Head title="Vendor Dashboard - KarawoHub" />

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r transform transition-transform duration-200 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-6 border-b flex items-center justify-between">
          <div className="flex items-center gap-2 text-red-600 font-bold text-xl">
             <Store className="w-6 h-6" />
             <span>Seller Center</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-gray-500">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 border-b bg-red-50/50">
            <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border-2 border-red-200">
                    <AvatarImage src={vendorInfo.avatar} />
                    <AvatarFallback>VN</AvatarFallback>
                </Avatar>
                <div className="overflow-hidden">
                    <p className="text-sm font-bold text-gray-900 truncate">{vendorInfo.name}</p>
                    <p className="text-xs text-gray-500 truncate">{vendorInfo.owner}</p>
                </div>
            </div>
        </div>

        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
          <button 
            onClick={() => { setActiveTab('overview'); setIsSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-red-50 text-red-600' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <TrendingUp className="w-4 h-4" /> Dashboard
          </button>
          <button 
            onClick={() => { setActiveTab('products'); setIsSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'products' ? 'bg-red-50 text-red-600' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <Package className="w-4 h-4" /> Products
          </button>
          <button 
            onClick={() => { setActiveTab('orders'); setIsSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'orders' ? 'bg-red-50 text-red-600' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <ShoppingBag className="w-4 h-4" /> Orders
            {stats.pendingOrders > 0 && (
                <Badge className="ml-auto bg-red-600 text-white hover:bg-red-700">
                    {stats.pendingOrders}
                </Badge>
            )}
          </button>
        </nav>
        
        <div className="p-4 border-t mt-auto">
            <Link 
                href={route('home')} 
                className="flex items-center gap-2 text-gray-500 hover:text-red-600 px-4 py-2 w-full transition-colors rounded-lg hover:bg-red-50"
            >
                <LogOut className="w-4 h-4" />
                <span>Exit Dashboard</span>
            </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        
        {/* Mobile Header */}
        <div className="lg:hidden p-4 bg-white border-b flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-gray-600">
                <Menu className="w-6 h-6" />
            </button>
            <h1 className="font-bold text-lg text-gray-900">Dashboard</h1>
        </div>

        <div className="p-8">
            {/* Header Content */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {activeTab === 'overview' && 'Dashboard Overview'}
                        {activeTab === 'products' && 'Product Management'}
                        {activeTab === 'orders' && 'Order Management'}
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">Manage your Karawo business effectively.</p>
                </div>
                
                {/* Action Buttons */}
                {activeTab === 'products' && (
                    <Link href={route('products.create')}> 
                        {/* Pastikan route 'products.create' ada di web.php */}
                        <Button className="bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-100">
                            <Plus className="w-4 h-4 mr-2" /> Add New Product
                        </Button>
                    </Link>
                )}
            </div>

            {/* --- TAB CONTENT: OVERVIEW --- */}
            {activeTab === 'overview' && (
                <div className="space-y-8">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white p-6 rounded-xl border shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                                    <DollarSign className="w-6 h-6 text-green-600" />
                                </div>
                                <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-full">
                                    +{stats.monthlyGrowth}%
                                </span>
                            </div>
                            <p className="text-2xl font-bold text-gray-900 mb-1">{formatRupiah(stats.totalSales)}</p>
                            <p className="text-sm text-gray-500">Total Revenue</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl border shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                                    <ShoppingBag className="w-6 h-6 text-blue-600" />
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.pendingOrders}</p>
                            <p className="text-sm text-gray-500">Orders Pending</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl border shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
                                    <Package className="w-6 h-6 text-purple-600" />
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.totalProducts}</p>
                            <p className="text-sm text-gray-500">Total Products</p>
                        </div>
                        
                        {/* Card Tambahan: Toko Performance */}
                        <div className="bg-gradient-to-br from-red-600 to-red-700 p-6 rounded-xl shadow-lg text-white">
                            <h3 className="font-bold text-lg mb-2">Toko Performance</h3>
                            <p className="text-red-100 text-sm mb-4">Rating toko anda sangat baik bulan ini!</p>
                            <div className="flex items-end gap-2">
                                <span className="text-3xl font-bold">4.9</span>
                                <span className="text-red-200 text-sm mb-1">/ 5.0</span>
                            </div>
                        </div>
                    </div>

                    {/* Recent Orders Table */}
                    <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                        <div className="p-6 border-b flex justify-between items-center bg-gray-50/50">
                            <h2 className="font-bold text-lg text-gray-900">Recent Orders</h2>
                            <Button variant="outline" size="sm" onClick={() => setActiveTab('orders')}>
                                View All Orders
                            </Button>
                        </div>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                <TableRow>
                                    <TableHead>Order ID</TableHead>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                                </TableHeader>
                                <TableBody>
                                {recentOrders.map((order) => (
                                    <TableRow key={order.id} className="hover:bg-gray-50">
                                        <TableCell className="font-medium text-gray-900">{order.id}</TableCell>
                                        <TableCell>{order.customer}</TableCell>
                                        <TableCell>{order.date}</TableCell>
                                        <TableCell className="font-medium text-red-600">
                                            {formatRupiah(order.total)}
                                        </TableCell>
                                        <TableCell>{getStatusBadge(order.status)}</TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                    <MoreVertical className="w-4 h-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem className="cursor-pointer">
                                                    <Eye className="w-4 h-4 mr-2" /> View Details
                                                </DropdownMenuItem>
                                                {order.status === 'pending' && (
                                                    <DropdownMenuItem className="cursor-pointer text-blue-600">
                                                        <Package className="w-4 h-4 mr-2" /> Process Order
                                                    </DropdownMenuItem>
                                                )}
                                            </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </div>
            )}
            
            {/* --- TAB CONTENT: PRODUCTS (Placeholder) --- */}
            {activeTab === 'products' && (
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-dashed">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                        <Package className="w-10 h-10 text-gray-300" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Product Management</h3>
                    <p className="text-gray-500 mb-8 text-center max-w-md">
                        Fitur manajemen produk lengkap (CRUD) akan diintegrasikan dengan database Laravel di sini.
                    </p>
                    <Link href={route('products.create')}>
                        <Button className="bg-red-600 hover:bg-red-700">
                            <Plus className="w-4 h-4 mr-2" /> Upload Produk Pertama
                        </Button>
                    </Link>
                </div>
            )}

            {/* --- TAB CONTENT: ORDERS (Placeholder) --- */}
            {activeTab === 'orders' && (
                <div className="bg-white rounded-xl border shadow-sm p-8 text-center">
                    <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-gray-900">Full Order History</h3>
                    <p className="text-gray-500">Halaman riwayat pesanan lengkap akan muncul di sini.</p>
                </div>
            )}

        </div>
      </main>
    </div>
  );
}