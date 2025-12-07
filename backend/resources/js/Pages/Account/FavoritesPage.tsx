import { useState } from 'react';
import { Heart, ShoppingCart, Trash2, X } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Card } from '@/Components/ui/card';

interface FavoriteItem {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  inStock: boolean;
}

const initialFavorites: FavoriteItem[] = [
  {
    id: 1,
    name: 'Red Evening Dress',
    price: 299,
    image: 'https://images.unsplash.com/photo-1643792132036-859d3be55fa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBkcmVzcyUyMGZhc2hpb258ZW58MXx8fHwxNzYxMzgwOTA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Women',
    inStock: true
  },
  {
    id: 2,
    name: 'Premium Suit',
    price: 599,
    image: 'https://images.unsplash.com/photo-1633193020624-67cd4dc6efcf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBzdWl0JTIwZmFzaGlvbnxlbnwxfHx8fDE3NjEzMDk0MTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Men',
    inStock: true
  },
  {
    id: 3,
    name: 'Designer Jacket',
    price: 399,
    image: 'https://images.unsplash.com/photo-1614453965422-33e3600d033d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGphY2tldCUyMGZhc2hpb258ZW58MXx8fHwxNzYxMzA3MjE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Women',
    inStock: true
  },
  {
    id: 4,
    name: 'Elegant Blouse',
    price: 159,
    image: 'https://images.unsplash.com/photo-1761117228880-df2425bd70da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGJsb3VzZSUyMGVsZWdhbnR8ZW58MXx8fHwxNzYxMzgxNzUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Women',
    inStock: false
  },
  {
    id: 5,
    name: 'Leather Jacket',
    price: 499,
    image: 'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBqYWNrZXQlMjBzdHlsZXxlbnwxfHx8fDE3NjEzODE3NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Men',
    inStock: true
  },
  {
    id: 6,
    name: 'Premium Accessories',
    price: 89,
    image: 'https://images.unsplash.com/photo-1569388330292-79cc1ec67270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzYxMjk1MzIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Accessories',
    inStock: true
  }
];

export function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(initialFavorites);

  const removeFavorite = (id: number) => {
    setFavorites(favorites.filter(item => item.id !== id));
  };

  const clearAllFavorites = () => {
    setFavorites([]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-white py-12 px-4 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl mb-2 flex items-center gap-3">
                <Heart className="w-10 h-10 text-red-600 fill-red-600" />
                My Favorites
              </h1>
              <p className="text-gray-600">
                {favorites.length} {favorites.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>
            {favorites.length > 0 && (
              <Button
                variant="outline"
                onClick={clearAllFavorites}
                className="border-red-600 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Favorites Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {favorites.length === 0 ? (
            <div className="text-center py-20">
              <Heart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h2 className="text-3xl mb-4 text-gray-800">Your wishlist is empty</h2>
              <p className="text-xl text-gray-600 mb-8">
                Save items you love to your favorites
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {favorites.map((item) => (
                <Card key={item.id} className="overflow-hidden group relative">
                  <button
                    onClick={() => removeFavorite(item.id)}
                    className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-red-50 transition-colors"
                    aria-label="Remove from favorites"
                  >
                    <X className="w-4 h-4 text-red-600" />
                  </button>

                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    <div className="absolute top-4 left-4 bg-white/90 text-gray-800 px-3 py-1 text-sm">
                      {item.category}
                    </div>
                    {!item.inStock && (
                      <div className="absolute bottom-4 left-4 right-4 bg-red-600 text-white text-center py-2">
                        Out of Stock
                      </div>
                    )}
                  </div>

                  <div className="p-4 bg-white">
                    <h3 className="mb-2">{item.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl text-red-600">${item.price}</span>
                      <Button
                        size="sm"
                        className="bg-red-600 hover:bg-red-700 text-white"
                        disabled={!item.inStock}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        {item.inStock ? 'Add' : 'Unavailable'}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Tips Section */}
      {favorites.length > 0 && (
        <section className="bg-white py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="mb-2">Save for Later</h3>
                <p className="text-gray-600 text-sm">
                  Keep track of items you're interested in
                </p>
              </div>
              <div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-red-600">🔔</span>
                </div>
                <h3 className="mb-2">Price Alerts</h3>
                <p className="text-gray-600 text-sm">
                  Get notified when prices drop
                </p>
              </div>
              <div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-red-600">📱</span>
                </div>
                <h3 className="mb-2">Share & Sync</h3>
                <p className="text-gray-600 text-sm">
                  Access your favorites on any device
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
