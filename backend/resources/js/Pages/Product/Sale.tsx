import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { ShoppingCart, Tag, Filter, Percent } from 'lucide-react';

// Import UI Components
import { Button } from '@/Components/ui/button';
import { Card } from '@/Components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/Components/ui/select';
import { Badge } from '@/Components/ui/badge';

// Import Layout
import MainLayout from '@/Layouts/MainLayout';

// Definisi Tipe Data
interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  discount: number; // Persentase diskon
}

// Data Mockup (Statis untuk tampilan, nanti bisa diganti data database)
const saleProducts: Product[] = [
  {
    id: 1,
    name: 'Red Evening Dress',
    price: 179000,
    originalPrice: 299000,
    discount: 40,
    image: 'https://images.unsplash.com/photo-1643792132036-859d3be55fa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Women'
  },
  {
    id: 2,
    name: 'Premium Suit',
    price: 399000,
    originalPrice: 599000,
    discount: 33,
    image: 'https://images.unsplash.com/photo-1633193020624-67cd4dc6efcf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Men'
  },
  {
    id: 3,
    name: 'Designer Handbag',
    price: 129000,
    originalPrice: 199000,
    discount: 35,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Accessories'
  },
  {
    id: 4,
    name: 'Summer Blouse',
    price: 89000,
    originalPrice: 149000,
    discount: 40,
    image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Women'
  },
  {
    id: 5,
    name: 'Leather Boots',
    price: 249000,
    originalPrice: 349000,
    discount: 28,
    image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Footwear'
  },
  {
    id: 6,
    name: 'Casual Jacket',
    price: 199000,
    originalPrice: 299000,
    discount: 33,
    image: 'https://images.unsplash.com/photo-1559551409-dadc959f76b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Men'
  },
  {
    id: 7,
    name: 'Gold Necklace',
    price: 159000,
    originalPrice: 229000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Accessories'
  },
  {
    id: 8,
    name: 'Floral Maxi Dress',
    price: 219000,
    originalPrice: 329000,
    discount: 33,
    image: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Women'
  }
];

export default function SalePage() {
  const [sortBy, setSortBy] = useState('discount');

  return (
    <MainLayout>
      <Head title="Flash Sale - Hemat hingga 50%" />

      <div className="min-h-screen bg-gray-50">
        
        {/* Header Banner */}
        <section className="bg-red-600 text-white py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4 tracking-tight">End of Season Sale</h1>
            <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
              Kesempatan terakhir! Dapatkan produk Karawo premium dengan harga spesial.
              Diskon hingga 50% untuk item pilihan.
            </p>
            <div className="flex justify-center gap-4">
              <Badge className="bg-white text-red-600 px-4 py-2 text-lg hover:bg-red-50">
                Up to 50% OFF
              </Badge>
              <Badge className="bg-red-800 text-white px-4 py-2 text-lg border border-red-700">
                Limited Time Only
              </Badge>
            </div>
          </div>
        </section>

        {/* Product Grid Section */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          
          {/* Toolbar */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-white p-4 rounded-lg shadow-sm border">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-700 flex items-center gap-2">
                <Tag className="w-5 h-5 text-red-600" />
                {saleProducts.length} Items on Sale
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort order" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="discount">Biggest Discount</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {saleProducts.map((product) => (
              <Card 
                key={product.id} 
                className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 font-bold text-sm shadow-md animate-pulse">
                    -{product.discount}%
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>

                <div className="p-5 bg-white">
                  <div className="text-xs text-gray-500 mb-1 uppercase tracking-wide font-semibold">
                    {product.category}
                  </div>
                  <Link href="#" className="block">
                    <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-red-600 transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-red-600">
                          Rp {product.price.toLocaleString('id-ID')}
                        </span>
                      </div>
                      <span className="text-sm text-gray-400 line-through">
                        Rp {product.originalPrice.toLocaleString('id-ID')}
                      </span>
                    </div>
                    
                    <Button 
                      size="sm" 
                      className="bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg shadow-red-100"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Bottom Banner Stats */}
        <section className="bg-black text-white py-16 px-4 mt-12 border-t border-gray-800">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Jangan Sampai Kehabisan!</h2>
            <p className="text-gray-400 mb-8 text-lg">
              Stok produk sale sangat terbatas. Update setiap hari jam 12.00 WIB.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 border border-gray-800 rounded-xl bg-white/5 backdrop-blur-sm">
                <div className="text-4xl font-bold text-red-500 mb-2">30%</div>
                <div className="text-gray-300 font-medium">Minimum Discount</div>
              </div>
              <div className="p-6 border border-gray-800 rounded-xl bg-white/5 backdrop-blur-sm">
                <div className="text-4xl font-bold text-red-500 mb-2">50%</div>
                <div className="text-gray-300 font-medium">Maximum Discount</div>
              </div>
              <div className="p-6 border border-gray-800 rounded-xl bg-white/5 backdrop-blur-sm">
                <div className="text-4xl font-bold text-red-500 mb-2">100+</div>
                <div className="text-gray-300 font-medium">New Items Added</div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </MainLayout>
  );
}