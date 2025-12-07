import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Store, Truck, Shield, RotateCcw } from 'lucide-react';

// Import Komponen
import HeroCarousel from '@/Components/HeroCarousel';
import Categories from '@/Components/Categories';
import FeaturedProducts from '@/Components/FeaturedProducts';
import MainLayout from '@/Layouts/MainLayout';

// Import Tipe Data
import { Product } from '@/types';

interface Props {
  featuredProducts: Product[]; // Data produk yang dikirim dari HomeController Laravel
}

export default function HomePage({ featuredProducts }: Props) {
  return (
    <MainLayout>
      <Head title="Home - Fashion Modern Karawo" />

      {/* 1. Hero Carousel Section */}
      <HeroCarousel />

      {/* 2. Categories Section */}
      <Categories />

      {/* 3. Featured Products Section (Data dari Database) */}
      <FeaturedProducts products={featuredProducts} />

      {/* 4. Service Features Section (Premium Quality, Free Shipping, dll) */}
      <section className="py-16 px-4 bg-white border-t">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {/* Feature 1 */}
            <div>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Premium Quality</h3>
              <p className="text-gray-600">
                Carefully selected materials and expert craftsmanship from Gorontalo artisans.
              </p>
            </div>

            {/* Feature 2 */}
            <div>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Free Shipping</h3>
              <p className="text-gray-600">
                On orders over Rp 500.000, delivered directly to your door.
              </p>
            </div>

            {/* Feature 3 */}
            <div>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Easy Returns</h3>
              <p className="text-gray-600">
                30-day return policy for any unworn items.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Quick Access Demo Section (Akses Cepat ke Login Vendor/Kurir) */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-2 text-gray-900">Bergabung Bersama Kami</h2>
            <p className="text-gray-600">Akses cepat untuk Mitra Penjual dan Kurir Logistik</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Vendor Card */}
            <Link 
              href={route('login')} 
              className="bg-white p-8 rounded-xl border-2 border-transparent hover:border-red-600 shadow-sm hover:shadow-md text-center group transition-all duration-300"
            >
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-red-100 transition-colors">
                <Store className="w-10 h-10 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900">Vendor Dashboard</h3>
              <p className="text-gray-600 mb-6">
                Kelola produk Karawo anda, pantau pesanan masuk, dan atur toko anda.
              </p>
              <span className="text-red-600 font-semibold group-hover:underline">Masuk sebagai Penjual &rarr;</span>
            </Link>

            {/* Courier Card */}
            <Link 
              href={route('login')} 
              className="bg-white p-8 rounded-xl border-2 border-transparent hover:border-red-600 shadow-sm hover:shadow-md text-center group transition-all duration-300"
            >
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-red-100 transition-colors">
                <Truck className="w-10 h-10 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900">Courier Portal</h3>
              <p className="text-gray-600 mb-6">
                Ambil tugas pengiriman, update status paket, dan pantau penghasilan.
              </p>
              <span className="text-red-600 font-semibold group-hover:underline">Masuk sebagai Kurir &rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}