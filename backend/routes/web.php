<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

// --- UBAH BAGIAN INI (Arahkan ke Folder Api) ---
use App\Http\Controllers\VendorProductPageController;
use App\Http\Controllers\Api\HomeController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\AuthController; // Jika login juga di API
use App\Http\Controllers\VendorDashboardController; // <-- Pastikan ini diimport
use App\Http\Controllers\Api\VendorProductController; // <-- Pastikan ini diimport

// --- PUBLIC ROUTES ---

// 1. Home Page
Route::get('/', [HomeController::class, 'index'])->name('home');

// Route untuk Halaman Wanita
Route::get('/women', [ProductController::class, 'index'])
    ->defaults('category', 'women') // Ini akan ditangkap controller
    ->name('products.women');

// Route untuk Halaman Pria
Route::get('/men', [ProductController::class, 'index'])
    ->defaults('category', 'men') // Ini akan ditangkap controller
    ->name('products.men');

// Route Sale
Route::get('/sale', [ProductController::class, 'index'])
    ->defaults('category', 'sale')
    ->name('products.sale');

// Route Detail
Route::get('/product/{id}', [ProductController::class, 'show'])
    ->name('products.show');
    
// 4. Static Pages
Route::get('/cart', function () {
    return Inertia::render('Cart/Index');
})->name('cart');

// --- AUTH ROUTES ---
Route::get('/login', function () {
    return Inertia::render('Auth/Login');
})->name('login');
Route::get('/register', function () {
    return Inertia::render('Auth/Register');
})->name('register');

// Proses Login (Bisa tetap Closure di sini atau pindah ke Api\AuthController)
Route::post('/login', function (Request $request) {
    $credentials = $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required'],
    ]);

    if (Auth::attempt($credentials, $request->remember)) {
        $request->session()->regenerate();
        $role = Auth::user()->role;

        if ($role === 'vendor') return redirect()->route('vendor.dashboard');
        if ($role === 'admin') return redirect()->route('admin.dashboard');
        if ($role === 'kurir') return redirect()->route('courier.dashboard');

        return redirect()->intended('/');
    }

    return back()->withErrors(['email' => 'Email atau password salah.']);
});

Route::post('/logout', function (Request $request) {
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();
    return redirect('/');
})->name('logout');

// --- PROTECTED ROUTES ---
Route::middleware(['auth'])->group(function () {
    Route::get('/account', function () {
        return Inertia::render('Account/Index');
    })->name('account');
    Route::get('/favorites', function () {
        return Inertia::render('Account/Favorites');
    })->name('favorites');

    // Vendor
   Route::middleware(['auth', 'role:vendor'])->prefix('vendor')->group(function () {
    
    // Rute Tampilan (View) - Menggunakan VendorProductPageController
    Route::get('/dashboard', [VendorDashboardControLler::class, 'index'])->name('vendor.dashboard'); 
    Route::get('/products', [VendorProductPageController::class, 'index'])->name('vendor.products.index');
    Route::get('/products/create', [VendorProductPageController::class, 'create'])->name('vendor.products.create');
    Route::get('/products/{product}/edit', [VendorProductPageController::class, 'edit'])->name('vendor.products.edit');
    // Note: products.show bisa dibuat jika diperlukan

    // Rute Aksi (API/Inertia Action) - Menggunakan VendorProductController
    // Rute ini dipanggil oleh Inertia.js (router.post/put/delete)
    Route::post('/products', [VendorProductController::class, 'store'])->name('vendor.products.store');
    Route::put('/products/{product}', [VendorProductController::class, 'update'])->name('vendor.products.update');
    Route::delete('/products/{product}', [VendorProductController::class, 'destroy'])->name('vendor.products.destroy');
});
    // routes/web.php
// ...
Route::middleware(['role:vendor'])->prefix('vendor')->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('Vendor/Dashboard');
    })->name('vendor.dashboard');

    // --- TAMBAHKAN ROUTE INI ---
    Route::get('/products/create', function () {
        return Inertia::render('Vendor/ProductCreate'); // Sesuaikan nama page
    })->name('products.create'); 
    // ----------------------------
});
// ...

    // Courier
    Route::middleware(['role:kurir'])->prefix('courier')->group(function () {
        Route::get('/dashboard', function () {
            return Inertia::render('Courier/Index');
        })->name('courier.dashboard');
    });

    // Admin
    Route::middleware(['role:admin'])->prefix('admin')->group(function () {
        Route::get('/dashboard', function () {
            return Inertia::render('Admin/Dashboard');
        })->name('admin.dashboard');
    });
});
