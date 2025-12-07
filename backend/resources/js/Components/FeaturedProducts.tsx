import React from 'react';
import { Link } from '@inertiajs/react';
import { ShoppingBag, Heart } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Product } from '@/types'; 

interface Props {
  products: Product[];
}

export default function FeaturedProducts({ products }: Props) {
  
  // Safe route helper
  const getHref = (name: string, params?: any) => {
    try {
      // @ts-ignore
      return route(name, params);
    } catch (e) {
      return '#';
    }
  };

  if (!products || products.length === 0) {
    return (
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
            <p className="text-gray-500">No products available at the moment.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
            <p className="text-gray-600">Best selling authentic designs</p>
          </div>
          <Link href={getHref('products.women')} className="text-red-600 font-semibold hover:underline hidden md:block">
            View All Products &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group bg-white rounded-xl border border-gray-100 hover:shadow-lg transition-all duration-300 overflow-hidden">
              {/* Product Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.nama}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Quick Actions (Appear on Hover) */}
                <div className="absolute bottom-4 left-0 right-0 px-4 flex gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                  <Button className="flex-1 bg-white text-gray-900 hover:bg-gray-100 shadow-sm border border-gray-200">
                    <ShoppingBag className="w-4 h-4 mr-2" /> Add to Cart
                  </Button>
                  <Button size="icon" variant="outline" className="bg-white hover:bg-gray-100 border-gray-200">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                {/* FIX 1: Menggunakan 'kategori' sesuai type definition */}
                <div className="text-xs text-gray-500 mb-1 capitalize">{product.kategori}</div> 
                
                <Link href={getHref('products.show', product.id)}>
                    <h3 className="font-bold text-gray-900 mb-1 hover:text-red-600 transition-colors line-clamp-1">
                    {product.nama}
                    </h3>
                </Link>
                
                <div className="flex items-center gap-2">
                   {/* FIX 2: Safety check pada harga */}
                   <span className="font-bold text-red-600">
                     Rp {(product.harga || 0).toLocaleString('id-ID')}
                   </span>
                   
                   {product.originalPrice && product.originalPrice > (product.harga || 0) && (
                      <span className="text-xs text-gray-400 line-through">
                        Rp {(product.originalPrice || 0).toLocaleString('id-ID')}
                      </span>
                   )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
            <Link href={getHref('products.women')} className="text-red-600 font-semibold hover:underline">
                View All Products &rarr;
            </Link>
        </div>
      </div>
    </section>
  );
}