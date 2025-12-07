import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { ShoppingCart, SlidersHorizontal, Filter } from 'lucide-react';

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

// Definisi Tipe Data Lokal (Untuk Mockup UI)
// Nanti bisa disesuaikan dengan interface Product dari database
interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
}

// Data Mockup (Sesuai Desain Figma)
const initialProducts: Product[] = [
  {
    id: 1,
    name: 'Premium Suit',
    price: 599000,
    image: 'https://images.unsplash.com/photo-1633193020624-67cd4dc6efcf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Suits',
    isNew: true
  },
  {
    id: 2,
    name: 'Casual Oxford Shirt',
    price: 89000,
    originalPrice: 129000,
    image: 'https://images.unsplash.com/photo-1603251579431-80414ecc7c71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Shirts'
  },
  {
    id: 3,
    name: 'Leather Jacket',
    price: 499000,
    image: 'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Jackets',
    isNew: true
  },
  {
    id: 4,
    name: 'Classic Chinos',
    price: 79000,
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Pants'
  },
  {
    id: 5,
    name: 'Denim Jacket',
    price: 129000,
    originalPrice: 159000,
    image: 'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Jackets'
  },
  {
    id: 6,
    name: 'Formal Trousers',
    price: 149000,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Pants'
  },
  {
    id: 7,
    name: 'Polo Shirt',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Shirts',
    isNew: true
  },
  {
    id: 8,
    name: 'Summer Shorts',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    category: 'Shorts'
  }
];

export default function MenPage() {
  const [sortBy, setSortBy] = useState('featured');
  // Bisa ditambahkan state untuk filter jika diperlukan nanti

  return (
    <MainLayout>
      <Head title="Men's Collection - KarawoHub" />

      <div className="min-h-screen bg-gray-50">
        
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center justify-center text-white overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=2070"
            alt="Men's Collection"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 text-center px-4">
            <h1 className="text-5xl font-bold mb-4 tracking-tight">Men's Collection</h1>
            <p className="text-xl max-w-2xl mx-auto text-gray-200">
              Temukan gaya modern yang dipadukan dengan sentuhan tradisional Karawo.
              Elegan, maskulin, dan berkelas.
            </p>
          </div>
        </section>

        {/* Filters & Grid Section */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          
          {/* Toolbar */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <div className="flex items-center gap-2">
              <Button variant="outline" className="flex gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
              <span className="text-gray-500 text-sm ml-2">
                Showing {initialProducts.length} results
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px] bg-white">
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
            {initialProducts.map((product) => (
              <Card 
                key={product.id} 
                className="group overflow-hidden border-none shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-96 overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                      <Badge className="bg-blue-600 hover:bg-blue-700 text-white border-none px-3 py-1">
                        NEW
                      </Badge>
                    )}
                    {product.originalPrice && (
                      <Badge className="bg-red-600 hover:bg-red-700 text-white border-none px-3 py-1">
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
                  <Link href="#" className="hover:text-red-600 transition-colors">
                    <h3 className="font-bold text-lg mb-2 text-gray-900">{product.name}</h3>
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
                      className="rounded-full bg-gray-900 hover:bg-red-600 text-white transition-colors shadow-md"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Load More (Opsional) */}
          <div className="mt-16 text-center">
             <Button variant="outline" size="lg" className="min-w-[200px]">
                Load More Products
             </Button>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}