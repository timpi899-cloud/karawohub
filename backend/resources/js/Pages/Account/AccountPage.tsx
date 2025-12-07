import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
  User, 
  Package, 
  Heart, 
  Settings, 
  MapPin, 
  CreditCard, 
  LogOut, 
  Bell, 
  Truck, 
  Star, 
  Gift 
} from 'lucide-react';

// Pastikan komponen UI ini sudah ada di folder resources/js/Components/ui
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/Components/ui/avatar';
import { Badge } from '@/Components/ui/badge';
import { Separator } from '@/Components/ui/separator';

// Import Layout (Opsional, jika sudah dibuat)
import MainLayout from '@/Layouts/MainLayout';

export default function AccountPage() {
  // Mock Data (Nanti diganti dengan data dari Laravel props)
  const user = {
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
    memberSince: '2023',
    tier: 'Platinum Member'
  };

  const recentOrders = [
    {
      id: '#ORD-2025-001',
      date: 'October 20, 2025',
      total: 598000,
      status: 'Delivered',
      items: 2,
      image: 'https://images.unsplash.com/photo-1643792132036-859d3be55fa7?w=100&q=80'
    },
    {
      id: '#ORD-2025-002',
      date: 'October 18, 2025',
      total: 299000,
      status: 'In Transit',
      items: 1,
      image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=100&q=80'
    },
    {
      id: '#ORD-2025-003',
      date: 'October 15, 2025',
      total: 449000,
      status: 'Processing',
      items: 3,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100&q=80'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-700 hover:bg-green-200';
      case 'In Transit': return 'bg-blue-100 text-blue-700 hover:bg-blue-200';
      case 'Processing': return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <MainLayout>
      <Head title="My Account" />
      
      <div className="min-h-screen bg-gray-50 pb-12">
        {/* Profile Header */}
        <section className="bg-white py-12 px-4 border-b">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <Avatar className="w-24 h-24 border-4 border-gray-50 shadow-sm">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                  <Badge variant="secondary" className="bg-red-100 text-red-700 hover:bg-red-200">
                    {user.tier}
                  </Badge>
                </div>
                <p className="text-gray-500 mb-4">{user.email} • Member since {user.memberSince}</p>
                
                <div className="flex gap-3">
                  <Button className="bg-red-600 hover:bg-red-700 text-white rounded-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                  <Button variant="outline" className="rounded-full">
                    View Public Profile
                  </Button>
                </div>
              </div>

              <div className="flex gap-8 text-center md:text-right border-t md:border-t-0 md:border-l pt-6 md:pt-0 md:pl-8 w-full md:w-auto">
                <div>
                  <div className="text-2xl font-bold text-gray-900">12</div>
                  <div className="text-sm text-gray-500">Orders</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">6</div>
                  <div className="text-sm text-gray-500">Favorites</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">2</div>
                  <div className="text-sm text-gray-500">Reviews</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Order History */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Package className="w-5 h-5 text-red-600" />
                  Recent Orders
                </h2>
                <Link href="#" className="text-red-600 hover:text-red-700 text-sm font-medium">
                  View All History
                </Link>
              </div>

              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <Card key={order.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                        <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                          <img src={order.image} alt="Order item" className="w-full h-full object-cover" />
                        </div>
                        
                        <div className="flex-1 w-full">
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                            <div>
                              <h3 className="font-bold text-lg">{order.id}</h3>
                              <p className="text-sm text-gray-500">{order.date}</p>
                            </div>
                            <Badge className={`mt-2 sm:mt-0 w-fit ${getStatusColor(order.status)}`}>
                              {order.status}
                            </Badge>
                          </div>
                          
                          <div className="flex justify-between items-end mt-4">
                            <p className="text-sm text-gray-600">
                              {order.items} {order.items === 1 ? 'item' : 'items'}
                            </p>
                            <p className="font-bold text-red-600">
                              Rp {order.total.toLocaleString('id-ID')}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <Separator className="my-4" />
                      
                      <div className="flex justify-end gap-3">
                        <Button variant="outline" size="sm">Track Order</Button>
                        <Button variant="outline" size="sm">View Details</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Right Column: Quick Actions */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Settings className="w-5 h-5 text-red-600" />
                Account
              </h2>

              <Card>
                <CardContent className="p-2">
                  <div className="space-y-1">
                    <Button variant="ghost" className="w-full justify-start h-12 text-base font-normal">
                      <Heart className="w-5 h-5 mr-3 text-gray-500" />
                      Wishlist & Favorites
                    </Button>
                    <Button variant="ghost" className="w-full justify-start h-12 text-base font-normal">
                      <MapPin className="w-5 h-5 mr-3 text-gray-500" />
                      Saved Addresses
                    </Button>
                    <Button variant="ghost" className="w-full justify-start h-12 text-base font-normal">
                      <CreditCard className="w-5 h-5 mr-3 text-gray-500" />
                      Payment Methods
                    </Button>
                    <Button variant="ghost" className="w-full justify-start h-12 text-base font-normal">
                      <Bell className="w-5 h-5 mr-3 text-gray-500" />
                      Notifications
                    </Button>
                    <Button variant="ghost" className="w-full justify-start h-12 text-base font-normal">
                      <User className="w-5 h-5 mr-3 text-gray-500" />
                      Account Settings
                    </Button>

                    <Separator className="my-2" />
                    
                    <Link href={route('logout')} method="post" as="button" className="w-full">
                      <Button variant="ghost" className="w-full justify-start h-12 text-base font-normal text-red-600 hover:text-red-700 hover:bg-red-50">
                        <LogOut className="w-5 h-5 mr-3" />
                        Sign Out
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Promo Card */}
              <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-xl p-6 text-white shadow-lg">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-red-100 text-sm font-medium mb-1">KarawoHub Points</p>
                    <h3 className="text-3xl font-bold">2,450</h3>
                  </div>
                  <Gift className="w-8 h-8 text-red-200" />
                </div>
                <p className="text-sm text-red-100 mb-4">You have enough points to redeem a voucher!</p>
                <Button variant="secondary" className="w-full bg-white text-red-600 hover:bg-gray-100">
                  Redeem Rewards
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Member Benefits Footer */}
        <div className="max-w-7xl mx-auto px-4 mt-12">
          <div className="bg-white rounded-xl border p-8 shadow-sm">
            <h2 className="text-center text-2xl font-bold mb-8 text-gray-900">Premium Member Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="font-bold mb-2">Free Shipping</h3>
                <p className="text-gray-500 text-sm">On all orders, no minimum spend required</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="font-bold mb-2">Early Access</h3>
                <p className="text-gray-500 text-sm">Shop new collections before everyone else</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="font-bold mb-2">Exclusive Rewards</h3>
                <p className="text-gray-500 text-sm">Birthday gifts and special member-only offers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}