<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        // Mengambil 8 produk terbaru untuk Hero Section / Featured
        $products = Product::with(['images', 'vendor'])
            ->where('status', 'aktif')
            ->latest()
            ->take(8)
            ->get()
            ->map(function ($product) {
                return [
                    'id' => $product->id,
                    'name' => $product->nama,
                    'price' => $product->harga,
                    'category' => $product->kategori,
                    // Ambil gambar pertama, atau placeholder jika kosong
                    'image' => $product->images->first() 
                        ? asset('storage/' . $product->images->first()->url) 
                        : 'https://placehold.co/400',
                    'vendor' => $product->vendor,
                ];
            });

        return Inertia::render('Home/Index', [
            'featuredProducts' => $products
        ]);
    }
}