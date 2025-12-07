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
        // 1. Ambil parameter kategori dari route (defaults di web.php)
        $category = $request->route()->parameter('category');

        // 2. Query dasar (Eager load gambar)
        $query = Product::with(['images']);

        // 3. Filter Kategori (Hanya jika kolom 'kategori' sudah Anda tambahkan di DB)
        // Jika belum migrate ulang, baris ini akan error.
        if ($category !== 'sale') {
             // Pastikan data di DB tersimpan sebagai 'women' atau 'men' (huruf kecil)
             $query->where('kategori', $category); 
        }

        // 4. Ambil data & Format sesuai kebutuhan React (Mapping)
        $products = $query->where('status', 'aktif') // Hanya tampilkan yg aktif
            ->latest()
            ->paginate(12)
            ->through(function ($product) {
                return [
                    'id' => $product->id,
                    // Mapping kolom DB (kiri: nama props React, kanan: nama kolom DB)
                    'name' => $product->nama,          
                    'price' => $product->harga,        
                    'originalPrice' => $product->harga, // Logic diskon bisa ditambah nanti
                    'image' => $product->images->first() 
                                ? asset('storage/' . $product->images->first()->url) 
                                : 'https://placehold.co/400', 
                    'category' => $product->kategori ?? 'General',
                    'isNew' => $product->created_at->diffInDays(now()) < 30,
                    'inStock' => $product->stok > 0
                ];
            });

        // 5. Tentukan View
        $view = 'Product/' . ucfirst($category); // Product/Women, Product/Men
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
                'name' => $product->nama,         // DB: nama
                'price' => $product->harga,       // DB: harga
                'originalPrice' => $product->harga,
                'description' => $product->deskripsi, // DB: deskripsi
                'rating' => 4.8, 
                'reviews' => 120, 
                'inStock' => $product->stok > 0,  // DB: stok
                'category' => $product->kategori ?? 'General',
                
                // Ambil semua gambar
                'images' => $product->images->map(fn($img) => asset('storage/' . $img->url)),
                
                // Fitur spesifik (motif/bahan)
                'features' => array_filter([
                    $product->motif ? "Motif: {$product->motif}" : null,
                    $product->bahan ? "Bahan: {$product->bahan}" : null,
                    'Asli Gorontalo',
                    'Handmade'
                ]),
                
                'vendor' => [
                    'id' => $product->vendor_id,
                    // Pastikan tabel vendors punya kolom 'nama_toko'
                    'name' => $product->vendor->nama_toko ?? 'Vendor Karawo', 
                    'location' => 'Gorontalo',
                    'rating' => 5.0,
                    'image' => 'https://placehold.co/100'
                ]
            ]
        ]);
    }
}