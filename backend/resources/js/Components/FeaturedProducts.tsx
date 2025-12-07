import React from 'react';
import { Link } from '@inertiajs/react';
import { ShoppingCart, Eye } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Card } from '@/Components/ui/card';
import { Product } from '@/types'; // Import tipe data yang kita buat di types/index.d.ts

interface FeaturedProductsProps {
  products: Product[]; // Menerima data produk dari database
}

export default function FeaturedProducts({ products = [] }: FeaturedProductsProps) {
  
  // Helper untuk format Rupiah
  const formatRupiah = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  // Helper untuk mendapatkan gambar produk
  const getProductImage = (product: Product) => {
    if (product.images && product.images.length > 0) {
      // Pastikan path storage sesuai config filesystems.php (biasanya perlu /storage/)
      return `/storage/${product.images[0].url}`;
    }
    // Gambar default jika produk tidak punya foto
    return 'https://placehold.co/400x600/e2e8f0/1e293b?text=No+Image';
  };

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Featured Collection</h2>
          <p className="text-gray-600">Handpicked Karawo styles just for you</p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500">Belum ada produk unggulan yang tersedia.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Card 
                key={product.id} 
                className="overflow-hidden group cursor-pointer border-2 border-transparent hover:border-red-600 transition-all duration-300"
              >
                {/* Image Container */}
                <div className="relative h-80 overflow-hidden bg-gray-100">
                  <img
                    src={getProductImage(product)}
                    alt={product.nama}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm shadow-sm">
                    {product.kategori || 'Collection'}
                  </div>

                  {/* Hover Actions (Optional) */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 gap-2">
                    <Link href={`/product/${product.id}`}>
                        <Button size="icon" variant="secondary" className="rounded-full shadow-lg hover:bg-red-600 hover:text-white">
                            <Eye className="w-5 h-5" />
                        </Button>
                    </Link>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 bg-white">
                  <Link href={`/product/${product.id}`}>
                    <h3 className="mb-2 font-medium text-gray-900 truncate hover:text-red-600 transition-colors">
                        {product.nama}
                    </h3>
                  </Link>
                  
                  {/* Vendor Name (Optional if available) */}
                  {product.vendor && (
                    <p className="text-xs text-gray-500 mb-2">{product.vendor.nama_toko}</p>
                  )}

                  <div className="flex items-center justify-between mt-3">
                    <span className="text-lg font-bold text-red-600">
                        {formatRupiah(product.harga)}
                    </span>
                    <Button 
                      size="sm" 
                      className="bg-red-600 hover:bg-red-700 text-white rounded-full px-4"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
        
        {/* View All Button */}
        <div className="text-center mt-12">
            <Link href="/shop">
                <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 px-8">
                    View All Products
                </Button>
            </Link>
        </div>
      </div>
    </section>
  );
}