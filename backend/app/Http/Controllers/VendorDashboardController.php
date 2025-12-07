<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Product; // Pastikan model Product diimport

class VendorDashboardController extends Controller
{
    // Menampilkan Dashboard (Overview)
    public function index(Request $request)
    {
        // Di sini Anda bisa mengirim data statistik (sales, orders) ke halaman Overview
        return Inertia::render('Vendor/Dashboard', [
            // Tambahkan props dashboard di sini
        ]);
    }

    // Menampilkan Halaman Daftar Produk (Untuk tab 'Products')
    public function productList(Request $request)
    {
        // Mendapatkan vendor yang sedang login
        $vendor = $request->user()->vendor; 

        // Mengambil dan memformat data produk dari vendor tersebut
        // Menggunakan logika yang mirip dengan VendorProductController Anda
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
                    'image' => $product->images->first() 
                                ? asset('storage/' . $product->images->first()->url) 
                                : 'https://placehold.co/100',
                    'sold' => 0, // Mock: Perlu Query Relasi untuk menghitung jumlah terjual
                ];
            });

        return Inertia::render('Vendor/Products/Index', [
            'products' => $products,
        ]);
    }

    // Menampilkan Halaman Tambah Produk
    public function createProduct()
    {
        return Inertia::render('Vendor/Products/Create');
    }
}