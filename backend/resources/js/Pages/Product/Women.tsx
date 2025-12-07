import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { ShoppingCart, Filter } from 'lucide-react';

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

// Definisi Tipe Data Lokal (Mockup)
interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
}

// Data Mockup (Disesuaikan dengan tema Karawo/Fashion)
const products: Product[] = [
  {
    id: 1,
    name: 'Elegant Evening Dress',
    price: 299000,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Dresses',
    isNew: true
  },
  {
    id: 2,
    name: 'Classic Red Blouse',
    price: 249000,
    originalPrice: 329000,
    image: 'https://images.unsplash.com/photo-1551163943-3f6a29e39426?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Tops',
    isNew: true
  },
  {
    id: 3,
    name: 'Designer Karawo Jacket',
    price: 399000,
    image: 'https://images.unsplash.com/photo-1548762739-16a707a216f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Jackets'
  },
  {
    id: 4,
    name: 'Floral Summer Dress',
    price: 159000,
    originalPrice: 199000,
    image: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Dresses'
  },
  {
    id: 5,
    name: 'Office Blazer',
    price: 349000,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Blazers'
  },
  {
    id: 6,
    name: 'Silk Scarf',
    price: 89000,
    originalPrice: 129000,
    image: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Accessories'
  },
  {
    id: 7,
    name: 'Casual White Tee',
    price: 99000,
    image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Tops',
    isNew: true
  },
  {
    id: 8,
    name: 'High Waist Skirt',
    price: 179000,
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Skirts'
  }
];

export default function WomenPage() {
  const [sortBy, setSortBy] = useState('featured');

  return (
    <MainLayout>
      <Head title="Women's Collection - KarawoHub" />

      <div className="min-h-screen bg-gray-50">
        
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center justify-center text-white overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070"
            alt="Women's Collection"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 text-center px-4">
            <h1 className="text-5xl font-bold mb-4 tracking-tight">Women's Collection</h1>
            <p className="text-xl max-w-2xl mx-auto text-gray-100">
              Elegan, Modern, dan Penuh Makna. Temukan keindahan sulaman Karawo dalam setiap helai busana wanita kami.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          
          {/* Toolbar (Filter & Sort) */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <div className="flex items-center gap-2">
              <Button variant="outline" className="flex gap-2 border-gray-300">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
              <span className="text-gray-500 text-sm ml-2">
                Showing {products.length} results
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px] bg-white border-gray-300">
                  <SelectValue placeholder="Sort order" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="newest">Newest Arrivals</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Card 
                key={product.id} 
                className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-96 overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                      <Badge className="bg-red-600 hover:bg-red-700 text-white border-none px-3 py-1 text-xs">
                        NEW
                      </Badge>
                    )}
                    {product.originalPrice && (
                      <Badge className="bg-black hover:bg-gray-800 text-white border-none px-3 py-1 text-xs">
                        SALE
                      </Badge>
                    )}
                  </div>

                  {/* Category Label */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 text-xs font-bold rounded-sm uppercase tracking-wider">
                    {product.category}
                  </div>
                </div>

                <div className="p-5 bg-white">
                  <Link href={`/product/${product.id}`} className="hover:text-red-600 transition-colors block">
                    <h3 className="font-bold text-lg mb-2 text-gray-900 truncate">{product.name}</h3>
                  </Link>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex flex-col">
                      <span className="text-lg font-bold text-red-600">
                        Rp {product.price.toLocaleString('id-ID')}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          Rp {product.originalPrice.toLocaleString('id-ID')}
                        </span>
                      )}
                    </div>
                    
                    <Button 
                      size="sm" 
                      className="rounded-full bg-gray-900 hover:bg-red-600 text-white transition-colors shadow-md w-10 h-10 p-0 flex items-center justify-center"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Load More Button */}
          <div className="mt-16 text-center">
             <Button variant="outline" size="lg" className="min-w-[200px] border-red-600 text-red-600 hover:bg-red-50">
                Load More Products
             </Button>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}