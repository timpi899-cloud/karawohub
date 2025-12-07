import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
  Users,
  Package,
  ShoppingBag,
  Settings,
  Search,
  MoreVertical,
  Edit,
  Trash2,
  Shield,
  BarChart3,
  LogOut
} from 'lucide-react';

// Pastikan komponen UI ini sudah ada di folder resources/js/Components/ui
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

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'users' | 'products' | 'orders'
  >('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  // --- MOCK DATA (Nanti ini bisa diganti dengan props dari Laravel Controller) ---
  const stats = {
    totalUsers: 2847,
    totalVendors: 156,
    totalProducts: 4521,
    totalOrders: 8934,
  };

  const users = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.j@example.com',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
      role: 'buyer',
      registrationDate: '2025-11-15',
      status: 'active',
    },
    {
      id: 2,
      name: 'Karawo Artisan Collection',
      email: 'vendor@karawo.com',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
      role: 'vendor',
      registrationDate: '2025-10-20',
      status: 'active',
    },
    {
      id: 3,
      name: 'Michael Chen',
      email: 'michael.c@courier.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
      role: 'courier',
      registrationDate: '2025-11-01',
      status: 'active',
    },
    {
      id: 4,
      name: 'Emma Davis',
      email: 'emma.d@example.com',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
      role: 'buyer',
      registrationDate: '2025-12-01',
      status: 'active',
    },
    {
      id: 5,
      name: 'Admin User',
      email: 'admin@modis.com',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
      role: 'admin',
      registrationDate: '2025-01-01',
      status: 'active',
    },
    {
      id: 6,
      name: 'James Wilson',
      email: 'james.w@example.com',
      avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef',
      role: 'buyer',
      registrationDate: '2025-11-28',
      status: 'suspended',
    },
  ];
  // -----------------------------------------------------------------------

  const getRoleBadge = (role: string) => {
    const roleConfig: Record<string, { label: string; className: string }> = {
      buyer: { label: 'Buyer', className: 'bg-gray-100 text-gray-700 hover:bg-gray-200' },
      vendor: { label: 'Vendor', className: 'bg-red-100 text-red-700 hover:bg-red-200' },
      courier: { label: 'Courier', className: 'bg-orange-100 text-orange-700 hover:bg-orange-200' },
      admin: { label: 'Admin', className: 'bg-purple-100 text-purple-700 hover:bg-purple-200' },
    };

    const config = roleConfig[role] || roleConfig.buyer;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; className: string }> = {
      active: { label: 'Active', className: 'bg-green-100 text-green-700 hover:bg-green-200' },
      suspended: { label: 'Suspended', className: 'bg-red-100 text-red-700 hover:bg-red-200' },
      pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' },
    };

    const config = statusConfig[status] || statusConfig.active;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      <Head title="Admin Dashboard" />

      {/* Dark Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-red-900 to-red-950 text-white min-h-screen sticky top-0 flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <Shield className="w-8 h-8" />
            <div>
              <h2 className="text-xl font-bold">Admin Panel</h2>
              <p className="text-xs text-red-200">KARAWO HUB</p>
            </div>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'dashboard'
                  ? 'bg-red-800 text-white'
                  : 'text-red-100 hover:bg-red-800/50'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Dashboard
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'users'
                  ? 'bg-red-800 text-white'
                  : 'text-red-100 hover:bg-red-800/50'
              }`}
            >
              <Users className="w-5 h-5" />
              User Management
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'products'
                  ? 'bg-red-800 text-white'
                  : 'text-red-100 hover:bg-red-800/50'
              }`}
            >
              <Package className="w-5 h-5" />
              Products
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'orders'
                  ? 'bg-red-800 text-white'
                  : 'text-red-100 hover:bg-red-800/50'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              Orders
            </button>

            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-100 hover:bg-red-800/50 transition-colors">
              <Settings className="w-5 h-5" />
              Settings
            </button>
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-red-800">
            <Link 
                href={route('home')} 
                className="flex items-center gap-3 text-red-200 hover:text-white transition-colors"
            >
                <LogOut className="w-5 h-5" />
                <span>Exit Panel</span>
            </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Dashboard Overview */}
        {activeTab === 'dashboard' && (
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
              <p className="text-gray-600">
                Monitor platform statistics and activity
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-gray-600" />
                  </div>
                </div>
                <p className="text-2xl font-bold mb-1">{stats.totalUsers.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total Users</p>
              </div>

              <div className="bg-white p-6 rounded-lg border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                <p className="text-2xl font-bold mb-1 text-red-600">
                  {stats.totalVendors.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600">Active Vendors</p>
              </div>

              <div className="bg-white p-6 rounded-lg border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <p className="text-2xl font-bold mb-1">{stats.totalProducts.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total Products</p>
              </div>

              <div className="bg-white p-6 rounded-lg border shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <p className="text-2xl font-bold mb-1">{stats.totalOrders.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total Orders</p>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg border shadow-sm">
              <div className="p-6 border-b">
                <h2 className="text-xl font-semibold">Recent User Registrations</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {users.slice(0, 5).map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={user.avatar} alt={user.name} />
                          <AvatarFallback>{user.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {getRoleBadge(user.role)}
                        <span className="text-sm text-gray-500">
                          {user.registrationDate}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* User Management */}
        {activeTab === 'users' && (
          <>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
                <p className="text-gray-600">
                  Manage all platform users and their roles
                </p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search users by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-lg border shadow-sm">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Email Address</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Registration Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={user.avatar} alt={user.name} />
                              <AvatarFallback>{user.name[0]}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{user.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{getRoleBadge(user.role)}</TableCell>
                        <TableCell>{user.registrationDate}</TableCell>
                        <TableCell>{getStatusBadge(user.status)}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Edit User
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Shield className="w-4 h-4 mr-2" />
                                Change Role
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete User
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

        {/* Products & Orders tabs (Placeholder) */}
        {(activeTab === 'products' || activeTab === 'orders') && (
          <div className="bg-white rounded-lg border p-12 text-center shadow-sm">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">
              {activeTab === 'products' ? 'Product' : 'Order'} Management
            </h2>
            <p className="text-gray-600">
              {activeTab === 'products'
                ? 'Product management features coming soon'
                : 'Order management features coming soon'}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}