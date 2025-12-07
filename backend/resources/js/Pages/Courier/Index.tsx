import React, { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import {
  MapPin, Navigation, Phone, Package, CheckCircle, Clock, User, Home, List, LogOut
} from 'lucide-react';

// Perbaikan Alias (Menggunakan alias '@/')
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { PageProps } from '@/types'; // Import PageProps

// --- MOCK DATA ---
// Mock delivery jobs
const deliveryJobs = {
  available: [
    {
      id: 'DEL-1234',
      orderId: 'ORD-1234',
      pickup: {
        vendor: 'Karawo Artisan Collection',
        address: 'Jl. Sudirman No. 123, Jakarta Pusat',
        phone: '+62 812-3456-7890',
      },
      delivery: {
        customer: 'Sarah Johnson',
        address: 'Jl. Gatot Subroto No. 456, Jakarta Selatan',
        phone: '+62 821-9876-5432',
      },
      distance: '5.2 km',
      fee: 25000,
      items: 2,
    },
    {
      id: 'DEL-1235',
      orderId: 'ORD-1235',
      pickup: {
        vendor: 'Modern Fashion Co.',
        address: 'Jl. Thamrin No. 789, Jakarta Pusat',
        phone: '+62 813-2468-1357',
      },
      delivery: {
        customer: 'Michael Chen',
        address: 'Jl. Rasuna Said No. 321, Jakarta Selatan',
        phone: '+62 822-1357-2468',
      },
      distance: '3.8 km',
      fee: 20000,
      items: 1,
    },
  ],
  active: [
    {
      id: 'DEL-1230',
      orderId: 'ORD-1230',
      pickup: {
        vendor: 'Batik Heritage',
        address: 'Jl. MH Thamrin No. 555, Jakarta Pusat',
        phone: '+62 814-5555-6666',
      },
      delivery: {
        customer: 'Emma Davis',
        address: 'Jl. Kuningan No. 888, Jakarta Selatan',
        phone: '+62 823-7777-8888',
      },
      distance: '4.5 km',
      fee: 22000,
      items: 3,
      status: 'picked_up',
    },
  ],
  completed: [
    {
      id: 'DEL-1229',
      orderId: 'ORD-1229',
      completedAt: '2025-12-07 14:30',
      fee: 25000,
      customer: 'James Wilson',
    },
    {
      id: 'DEL-1228',
      orderId: 'ORD-1228',
      completedAt: '2025-12-07 12:15',
      fee: 20000,
      customer: 'Lisa Anderson',
    },
  ],
};
// --- END MOCK DATA ---

// Component utama
export default function CourierIndex() {
  const [activeTab, setActiveTab] = useState<'available' | 'active' | 'completed'>(
    'available'
  );
  
  // Ambil data user dari Inertia Props
  const { auth } = usePage<PageProps>().props;
  const user = auth?.user;

  const handleAcceptJob = (jobId: string) => {
    alert(`Job ${jobId} accepted! Navigating to pickup location...`);
    // TODO: Ganti alert ini dengan POST request Inertia ke endpoint /courier/job/accept
  };

  const handleMarkDelivered = (jobId: string) => {
    alert(`Delivery ${jobId} marked as completed!`);
    // TODO: Ganti alert ini dengan POST request Inertia ke endpoint /courier/job/complete
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Head title="Courier Portal" />
      
      {/* Top Navigation - High Contrast for Outdoor Visibility */}
      <div className="bg-red-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-bold">Courier Portal</h1>
            <div className="flex items-center gap-4">
              {/* Display User Name */}
              <span className="text-sm hidden sm:block">
                Hi, {user?.nama.split(' ')[0] || 'Kurir'}
              </span>
              
              {/* Logout Button menggunakan Link Inertia */}
              <Link href={route('logout')} method="post" as="button" className="p-1 hover:bg-red-700 rounded transition" aria-label="Logout">
                <LogOut className="w-5 h-5" />
              </Link>
              
              <Badge className="bg-white text-red-600 px-3 py-1">
                Available: {deliveryJobs.available.length}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation (Sisanya sama) */}
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('available')}
              className={`flex-1 py-4 relative ${
                activeTab === 'available'
                  ? 'text-red-600'
                  : 'text-gray-600'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <List className="w-5 h-5" />
                Available
              </div>
              {activeTab === 'available' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-600" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('active')}
              className={`flex-1 py-4 relative ${
                activeTab === 'active'
                  ? 'text-red-600'
                  : 'text-gray-600'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Package className="w-5 h-5" />
                Active
                {deliveryJobs.active.length > 0 && (
                  <Badge className="bg-red-600 text-white ml-1">
                    {deliveryJobs.active.length}
                  </Badge>
                )}
              </div>
              {activeTab === 'active' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-600" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`flex-1 py-4 relative ${
                activeTab === 'completed'
                  ? 'text-red-600'
                  : 'text-gray-600'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Completed
              </div>
              {activeTab === 'completed' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-600" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Available Jobs */}
        {activeTab === 'available' && (
          <div className="space-y-4">
            {deliveryJobs.available.length === 0 ? (
              <div className="bg-white rounded-lg p-12 text-center">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No available deliveries at the moment</p>
              </div>
            ) : (
              deliveryJobs.available.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-lg shadow-md border-2 border-gray-200"
                >
                  {/* Header */}
                  <div className="bg-red-50 px-6 py-4 border-b flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Delivery ID</p>
                      <p className="text-lg">{job.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Delivery Fee</p>
                      <p className="text-xl text-red-600">
                        Rp {job.fee.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>

                  {/* Pickup Location */}
                  <div className="px-6 py-5 border-b bg-blue-50/50">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                          <Home className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600 mb-1">PICKUP FROM</p>
                        <p className="mb-1">{job.pickup.vendor}</p>
                        <p className="text-sm text-gray-700 mb-2">
                          {job.pickup.address}
                        </p>
                        <a
                          href={`tel:${job.pickup.phone}`}
                          className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
                        >
                          <Phone className="w-4 h-4" />
                          {job.pickup.phone}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Delivery Location */}
                  <div className="px-6 py-5 border-b">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600 mb-1">DELIVER TO</p>
                        <p className="mb-1">{job.delivery.customer}</p>
                        <p className="text-sm text-gray-700 mb-2">
                          {job.delivery.address}
                        </p>
                        <a
                          href={`tel:${job.delivery.phone}`}
                          className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700"
                        >
                          <Phone className="w-4 h-4" />
                          {job.delivery.phone}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Footer Info & Actions */}
                  <div className="px-6 py-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Navigation className="w-4 h-4" />
                          {job.distance}
                        </div>
                        <div className="flex items-center gap-1">
                          <Package className="w-4 h-4" />
                          {job.items} {job.items === 1 ? 'item' : 'items'}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        className="flex-1 h-12 border-2"
                        onClick={() => alert('Opening map...')}
                      >
                        <Navigation className="w-5 h-5 mr-2" />
                        View Route
                      </Button>
                      <Button
                        className="flex-1 h-12 bg-red-600 hover:bg-red-700 text-white"
                        onClick={() => handleAcceptJob(job.id)}
                      >
                        Accept Job
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Active Deliveries */}
        {activeTab === 'active' && (
          <div className="space-y-4">
            {deliveryJobs.active.length === 0 ? (
              <div className="bg-white rounded-lg p-12 text-center">
                <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No active deliveries</p>
              </div>
            ) : (
              deliveryJobs.active.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-lg shadow-md border-2 border-red-200"
                >
                  {/* Active Job Header */}
                  <div className="bg-red-600 text-white px-6 py-4 border-b flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Active Delivery</p>
                      <p className="text-lg">{job.id}</p>
                    </div>
                    <Badge className="bg-white text-red-600">
                      {job.status === 'picked_up' ? 'Picked Up' : 'In Transit'}
                    </Badge>
                  </div>

                  {/* Delivery Info */}
                  <div className="px-6 py-5 border-b">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600 mb-1">DELIVERING TO</p>
                        <p className="mb-1">{job.delivery.customer}</p>
                        <p className="text-sm text-gray-700 mb-2">
                          {job.delivery.address}
                        </p>
                        <a
                          href={`tel:${job.delivery.phone}`}
                          className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700"
                        >
                          <Phone className="w-4 h-4" />
                          {job.delivery.phone}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="px-6 py-4">
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        className="flex-1 h-12 border-2"
                        onClick={() => alert('Opening navigation...')}
                      >
                        <Navigation className="w-5 h-5 mr-2" />
                        Navigate
                      </Button>
                      <Button
                        className="flex-1 h-12 bg-red-600 hover:bg-red-700 text-white"
                        onClick={() => handleMarkDelivered(job.id)}
                      >
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Mark Delivered
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Completed Deliveries */}
        {activeTab === 'completed' && (
          <div className="space-y-3">
            {deliveryJobs.completed.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-lg shadow-sm border p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="mb-1">{job.id}</p>
                    <p className="text-sm text-gray-600">
                      {job.customer} • {job.completedAt}
                    </p>
                  </div>
                </div>
                <p className="text-green-600">
                  +Rp {job.fee.toLocaleString('id-ID')}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}