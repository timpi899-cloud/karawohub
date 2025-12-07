<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        // Mengambil 8 produk terbaru untuk ditampilkan di Hero/Featured
        // Pastikan model Product ada dan punya relasi images/vendor
        $products = Product::with(['images', 'vendor'])
            ->latest()
            ->take(8)
            ->get()
            ->map(function ($product) {
                return [
                    'id' => $product->id,
                    'name' => $product->nama, // Sesuaikan dengan kolom DB kamu (nama/name)
                    'price' => $product->harga,
                    'category' => $product->kategori,
                    // Ambil URL gambar pertama atau placeholder
                    'image' => $product->images->first() ? asset('storage/' . $product->images->first()->url) : 'https://placehold.co/400',
                    'vendor' => $product->vendor,
                ];
            });

        return Inertia::render('Home/Index', [
            'featuredProducts' => $products
        ]);
    }
}