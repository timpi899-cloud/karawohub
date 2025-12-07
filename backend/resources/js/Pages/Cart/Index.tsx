import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
  Minus, 
  Plus, 
  Trash2, 
  ShoppingBag, 
  Tag, 
  ArrowRight, 
  ArrowLeft, 
  Truck, 
  ShieldCheck 
} from 'lucide-react';

// Import UI Components
import { Button } from '@/Components/ui/button';
import { Card } from '@/Components/ui/card';
import { Separator } from '@/Components/ui/separator';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';

// Import Layout
import MainLayout from '@/Layouts/MainLayout';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size: string;
  color: string;
}

// Mock Data (Disesuaikan ke Rupiah)
const initialCartItems: CartItem[] = [
  {
    id: 1,
    name: 'Red Evening Dress',
    price: 299000,
    image: 'https://images.unsplash.com/photo-1643792132036-859d3be55fa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    quantity: 1,
    size: 'M',
    color: 'Red'
  },
  {
    id: 2,
    name: 'Premium Suit',
    price: 599000,
    image: 'https://images.unsplash.com/photo-1633193020624-67cd4dc6efcf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    quantity: 1,
    size: '42',
    color: 'Navy'
  },
  {
    id: 3,
    name: 'Designer Handbag',
    price: 129000,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    quantity: 1,
    size: 'One Size',
    color: 'Brown'
  }
];

export default function ShoppingBagPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
  const [promoCode, setPromoCode] = useState('');

  const updateQuantity = (id: number, change: number) => {
    setCartItems(items =>
      items.map(item => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + change);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500000 ? 0 : 25000; // Gratis ongkir jika > 500rb
  const discount = promoCode === 'KARAWOHUB' ? subtotal * 0.1 : 0; // Contoh logika diskon
  const total = subtotal + shipping - discount;

  // Format Rupiah
  const formatRupiah = (number: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number);
  };

  return (
    <MainLayout>
      <Head title="Shopping Bag" />

      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8 flex items-center gap-3 text-gray-900">
            <ShoppingBag className="w-8 h-8 text-red-600" />
            Shopping Bag
            <span className="text-lg font-normal text-gray-500 ml-2">
              ({cartItems.length} items)
            </span>
          </h1>

          {cartItems.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border border-dashed">
              <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Keranjang Anda Kosong</h2>
              <p className="text-gray-500 mb-8">Yuk, mulai belanja dan penuhi gaya Karawo Anda!</p>
              <Link href={route('home')}>
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  Mulai Belanja
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column: Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id} className="p-4 flex gap-4 hover:shadow-md transition-shadow">
                    <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-lg text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-500">
                            Size: {item.size} • Color: {item.color}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center border rounded-lg bg-gray-50">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-2 hover:bg-gray-100 rounded-l-lg transition-colors"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-2 hover:bg-gray-100 rounded-r-lg transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="font-bold text-lg text-gray-900">
                          {formatRupiah(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}

                <div className="mt-6">
                  <Link 
                    href={route('home')} 
                    className="inline-flex items-center text-red-600 hover:text-red-700 font-medium"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Continue Shopping
                  </Link>
                </div>
              </div>

              {/* Right Column: Order Summary */}
              <div className="lg:col-span-1">
                <Card className="p-6 sticky top-24">
                  <h2 className="text-xl font-bold mb-6 text-gray-900">Order Summary</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span>{formatRupiah(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Shipping Estimate</span>
                      <span>{shipping === 0 ? <span className="text-green-600">Gratis</span> : formatRupiah(shipping)}</span>
                    </div>
                    {shipping === 0 && (
                        <div className="text-xs text-green-600 flex items-center gap-1">
                            <Truck className="w-3 h-3" /> Gratis ongkir diaktifkan
                        </div>
                    )}
                    {discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount</span>
                        <span>-{formatRupiah(discount)}</span>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between text-lg font-bold text-gray-900">
                      <span>Total</span>
                      <span className="text-red-600">{formatRupiah(total)}</span>
                    </div>
                  </div>

                  {/* Promo Code */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Promo Code
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Try KARAWOHUB"
                          className="pl-9"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                        />
                      </div>
                      <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                        Apply
                      </Button>
                    </div>
                  </div>

                  <Link href={route('home')}> 
                    {/* Nanti diganti route('checkout') jika sudah ada */}
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white h-12 text-lg shadow-lg shadow-red-100 mb-4">
                        Proceed to Checkout
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>

                  {/* Security Badge */}
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    <span>Secure Checkout & 30-Day Returns</span>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* Recommendations Section */}
          {cartItems.length > 0 && (
            <section className="mt-16 bg-white rounded-xl p-8 border">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-2 text-gray-900">You Might Also Like</h2>
                <p className="text-gray-600">Complete your look with these items</p>
              </div>
              <div className="text-center">
                <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                  View Recommendations
                </Button>
              </div>
            </section>
          )}
        </div>
      </div>
    </MainLayout>
  );
}