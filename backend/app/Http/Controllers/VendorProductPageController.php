<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Product;

// Controller ini menangani tampilan (GET requests)
class VendorProductPageController extends Controller
{
    /**
     * Menampilkan Halaman Daftar Produk (Products/Index.tsx)
     */
    public function index(Request $request)
    {
        $vendor = $request->user()->vendor; 

        $products = $vendor->products()
            ->with('images')
            ->latest()
            ->paginate(10)
            ->through(function ($product) {
                return [
                    'id' => $product->id,
                    'nama' => $product->nama,
                    'harga' => $product->harga,
                    'stok' => $product->stok,
                    'status' => $product->status,
                    'sold' => 0, // Placeholder
                    'image' => $product->images->first() 
                                ? asset('storage/' . $product->images->first()->url) 
                                : 'https://placehold.co/100',
                ];
            });

        return Inertia::render('Vendor/Products/Index', [
            'products' => $products,
        ]);
    }

    /**
     * Menampilkan Halaman Form Tambah Produk (Products/Create.tsx)
     */
    public function create()
    {
        return Inertia::render('Vendor/Products/Create');
    }

    /**
     * Menampilkan Halaman Edit Produk (Products/Edit.tsx)
     */
    public function edit(Request $request, $id)
    {
        $product = $request->user()->vendor->products()->findOrFail($id);

        return Inertia::render('Vendor/Products/Edit', [
            'product' => $product,
        ]);
    }
}