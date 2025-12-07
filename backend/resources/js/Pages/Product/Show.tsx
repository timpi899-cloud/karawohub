import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
  Heart, 
  ShoppingBag, 
  Star, 
  Store, 
  MapPin, 
  ChevronLeft, 
  Minus, 
  Plus, 
  Share2,
  ShieldCheck,
  Truck // <--- Tambahkan ini
} from 'lucide-react';

// Import UI Components
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/Components/ui/tabs';
import { Separator } from '@/Components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/Components/ui/avatar';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/Components/ui/tooltip";

// Import Layout
import MainLayout from '@/Layouts/MainLayout';

export default function ProductDetailPage() {
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  // --- MOCK DATA (Nanti diganti dengan props 'product' dari Laravel) ---
  const product = {
    id: 1,
    name: 'Premium Karawo Silk Blouse',
    price: 899000,
    originalPrice: 1299000,
    discount: 31,
    rating: 4.8,
    reviews: 124,
    inStock: true,
    category: 'Women',
    sku: 'KRW-BLS-001',
    description: 'Blus sutra premium dengan sulaman Karawo asli Gorontalo. Dibuat dengan ketelitian tinggi oleh pengrajin lokal berpengalaman. Motif bunga khas yang melambangkan keanggunan alam Gorontalo. Cocok untuk acara formal maupun semi-formal.',
    features: [
      'Bahan: 100% Sutra Asli (Premium Silk)',
      'Teknik Sulam: Karawo Ikat Manual',
      'Waktu Pengerjaan: 2 Minggu per potong',
      'Perawatan: Dry Clean Only',
      'Available Sizes: S, M, L, XL'
    ],
    images: [
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=1080', // Model 1
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1080', // Detail Kain
      'https://images.unsplash.com/photo-1467043237213-65f2da53396f?q=80&w=1080', // Model 2
    ],
    vendor: {
      id: 101,
      name: 'Karawo Artisan Collection',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200',
      location: 'Kota Gorontalo',
      rating: 4.9,
      totalProducts: 45,
      joined: '2023'
    }
  };

  const handleQuantityChange = (type: 'inc' | 'dec') => {
    if (type === 'dec' && quantity > 1) setQuantity(q => q - 1);
    if (type === 'inc' && quantity < 10) setQuantity(q => q + 1);
  };

  return (
    <MainLayout>
      <Head title={product.name} />

      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Breadcrumb / Back Button */}
          <div className="mb-6">
            <Link 
              href={route('home')} 
              className="inline-flex items-center text-gray-600 hover:text-red-600 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back to Shop
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Column: Image Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-[3/4] bg-white rounded-2xl overflow-hidden shadow-sm border">
                <img 
                  src={product.images[selectedImage]} 
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                {product.discount > 0 && (
                  <Badge className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-lg">
                    -{product.discount}%
                  </Badge>
                )}
                <button 
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="absolute top-4 right-4 p-3 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-sm"
                >
                  <Heart className={`w-6 h-6 ${isFavorite ? 'fill-red-600 text-red-600' : 'text-gray-600'}`} />
                </button>
              </div>

              {/* Thumbnail Grid */}
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === idx ? 'border-red-600 ring-2 ring-red-100' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Product Details */}
            <div>
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border mb-6">
                
                {/* Header Info */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <Badge variant="outline" className="mb-2 text-red-600 border-red-200 bg-red-50">
                      {product.category}
                    </Badge>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center text-yellow-400">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="ml-1 text-gray-900 font-medium">{product.rating}</span>
                      </div>
                      <span>{product.reviews} Reviews</span>
                      <span>•</span>
                      <span className="text-green-600 font-medium flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4" /> In Stock
                      </span>
                    </div>
                  </div>
                </div>

                {/* Price Section */}
                <div className="mb-8 p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-end gap-3">
                    <span className="text-4xl font-bold text-red-600">
                      Rp {product.price.toLocaleString('id-ID')}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-xl text-gray-400 line-through mb-1">
                        Rp {product.originalPrice.toLocaleString('id-ID')}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Termasuk pajak. Gratis ongkir tersedia.</p>
                </div>

                <Separator className="my-6" />

                {/* Selectors */}
                <div className="space-y-6">
                  {/* Size Selector */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-900">Select Size</span>
                      <button className="text-sm text-red-600 hover:underline">Size Guide</button>
                    </div>
                    <div className="flex gap-3">
                      {['S', 'M', 'L', 'XL'].map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`w-12 h-12 rounded-lg border font-medium transition-all ${
                            selectedSize === size
                              ? 'bg-red-600 text-white border-red-600'
                              : 'bg-white text-gray-600 border-gray-200 hover:border-red-600'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div>
                    <span className="font-medium text-gray-900 block mb-2">Quantity</span>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border rounded-lg bg-white">
                        <button 
                          onClick={() => handleQuantityChange('dec')}
                          className="p-3 hover:text-red-600 disabled:opacity-50"
                          disabled={quantity <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center font-medium">{quantity}</span>
                        <button 
                          onClick={() => handleQuantityChange('inc')}
                          className="p-3 hover:text-red-600"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-sm text-gray-500">
                        {product.inStock ? 'Tersedia stok banyak' : 'Stok terbatas'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mt-8">
                  <Button className="flex-1 bg-red-600 hover:bg-red-700 h-14 text-lg rounded-xl shadow-lg shadow-red-100">
                    <ShoppingBag className="w-5 h-5 mr-2" />
                    Add to Cart
                  </Button>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="outline" className="h-14 w-14 rounded-xl border-2">
                          <Share2 className="w-5 h-5 text-gray-600" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Share Product</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>

              {/* Vendor Info Block (Fitur KarawoHub) */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border mb-6">
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16 border-2 border-red-100">
                    <AvatarImage src={product.vendor.image} />
                    <AvatarFallback className="bg-red-50 text-red-600 font-bold">KA</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                      {product.vendor.name}
                      <Badge variant="secondary" className="bg-blue-50 text-blue-700 text-xs hover:bg-blue-100">
                        Verified
                      </Badge>
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {product.vendor.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" /> {product.vendor.rating}
                      </span>
                      <span>{product.vendor.totalProducts} Products</span>
                    </div>
                  </div>
                  <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                    <Store className="w-4 h-4 mr-2" />
                    Visit Store
                  </Button>
                </div>
              </div>

              {/* Product Tabs */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <Tabs defaultValue="description">
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="description">Description</TabsTrigger>
                    <TabsTrigger value="shipping">Shipping Info</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="description" className="space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                      {product.description}
                    </p>
                    <h4 className="font-bold text-gray-900 mt-4">Spesifikasi Produk:</h4>
                    <ul className="space-y-2">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-gray-700">
                          <div className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                  
                  <TabsContent value="shipping" className="space-y-4 text-gray-700">
                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                      <Truck className="w-5 h-5 text-gray-600 mt-1" />
                      <div>
                        <p className="font-bold text-gray-900">Pengiriman Standar</p>
                        <p className="text-sm">Estimasi 3-5 hari kerja</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                      <ShieldCheck className="w-5 h-5 text-gray-600 mt-1" />
                      <div>
                        <p className="font-bold text-gray-900">Garansi Pengiriman</p>
                        <p className="text-sm">Paket diasuransikan penuh selama perjalanan.</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-4 italic">
                      *Waktu pengiriman bisa bervariasi tergantung lokasi tujuan. Pengiriman dilakukan langsung dari Gorontalo.
                    </p>
                  </TabsContent>
                </Tabs>
              </div>

            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}