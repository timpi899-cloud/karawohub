import React, { ReactNode } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { TrendingUp, Package, ShoppingBag, LogOut, Store, Home } from 'lucide-react';
import { PageProps } from '@/types'; // Pastikan types diimpor

interface Props {
    children: ReactNode;
    title?: string;
    activeRouteName: string;
}

export default function VendorLayout({ children, title }: Props) {
    const { auth, ziggy } = usePage<PageProps & { ziggy: { location: { name: string } } }>().props;
    const vendorName = auth?.user?.nama || 'Vendor';
    const currentRoute = ziggy.location.name; // Ambil nama rute saat ini

    const navItems = [
        { name: 'Dashboard', icon: TrendingUp, route: 'vendor.dashboard' },
        { name: 'Products', icon: Package, route: 'vendor.products.index' }, // Rute Products List
        { name: 'Orders', icon: ShoppingBag, route: 'vendor.orders.index' }, // Asumsi rute Orders ada
    ];
    
    // Helper untuk menentukan apakah tombol navigasi aktif
    const isActive = (route: string) => {
        // Cek apakah rute saat ini sama dengan rute item navigasi
        return currentRoute === route;
    };
    
    // Helper untuk rute
    const getHref = (route: string) => {
        try {
            // @ts-ignore
            return route(route);
        } catch (e) {
            return '#'; // Fallback
        }
    };


    return (
        <div className="min-h-screen bg-gray-50">
            <Head title={title ? `${title} - Vendor Portal` : 'Vendor Portal'} />
            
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
                                <Link href={getHref('home')} className="text-gray-400 hover:text-red-600 transition" title="Kembali ke Marketplace">
                                    <Home className="w-5 h-5" />
                                </Link>
                            </div>
                            <p className="text-sm text-gray-500 mb-6">Welcome, {vendorName}!</p>
                            
                            <nav className="space-y-2">
                                {navItems.map((item) => (
                                    <Link key={item.name} href={getHref(item.route)}>
                                        <button
                                            className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                                                isActive(item.route)
                                                    ? 'bg-red-50 text-red-600 font-semibold'
                                                    : 'text-gray-700 hover:bg-gray-100'
                                            }`}
                                        >
                                            <item.icon className="w-5 h-5" />
                                            {item.name}
                                        </button>
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    </div>
                    
                    {/* Logout Section */}
                    <div className="p-6 border-t">
                        <Link href={getHref('logout')} method="post" as="button" className="w-full text-left text-gray-500 hover:text-red-600 flex items-center gap-3">
                            <LogOut className="w-5 h-5" />
                            Log out
                        </Link>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}