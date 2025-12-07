<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Inertia\Inertia;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    // Halaman List Produk (Women/Men/Sale)
    public function index(Request $request)
    {
        $category = $request->route()->parameter('category');
        $query = Product::with(['images']);

        if ($category !== 'sale') {
            $query->where('kategori', $category);
        }

        $products = $query->where('status', 'aktif')
            ->latest()
            ->paginate(12)
            ->through(function ($product) {
                return [
                    'id' => $product->id,
                    // Fix Mapping: Menggunakan nama kolom DB
                    'nama' => $product->nama,
                    'harga' => $product->harga,

                    // Properti Tambahan untuk Frontend
                    'originalPrice' => $product->harga * 1.2, // Simulasi harga coret
                    'image' => $product->images->first()
                        ? asset('storage/' . $product->images->first()->url)
                        // Jika tidak ada gambar di DB, gunakan URL placeholder murni
                        : 'https://via.placeholder.com/640x480.png',
                    'kategori' => $product->kategori ?? 'General',
                    'isNew' => $product->created_at->diffInDays(now()) < 30,
                    'inStock' => $product->stok > 0
                ];
            });

        $view = 'Product/' . ucfirst($category);
        if ($category === 'sale') $view = 'Product/Sale';

        return Inertia::render($view, [
            'products' => $products
        ]);
    }

    // Halaman Detail Produk
    public function show($id)
    {
        $product = Product::with(['images', 'vendor'])->findOrFail($id);

        return Inertia::render('Product/Show', [
            'product' => [
                'id' => $product->id,
                'nama' => $product->nama,
                'harga' => $product->harga,
                'originalPrice' => $product->harga * 1.2,
                'deskripsi' => $product->deskripsi,
                'stok' => $product->stok,
                'inStock' => $product->stok > 0,
                'kategori' => $product->kategori,
                'images' => $product->images->map(fn($img) => asset('storage/' . $img->url)),
                'features' => [
                    $product->motif ? "Motif: {$product->motif}" : null,
                    $product->bahan ? "Bahan: {$product->bahan}" : null,
                    'Asli Gorontalo',
                    'Handmade'
                ],
                'vendor' => [
                    'name' => $product->vendor->nama_toko ?? 'Official Store',
                    'location' => 'Gorontalo',
                    'rating' => 4.9,
                    'image' => 'https://placehold.co/100'
                ]
            ]
        ]);
    }
}
