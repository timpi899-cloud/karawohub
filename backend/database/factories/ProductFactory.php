<?php

namespace Database\Factories;

use App\Models\Product;
use App\Models\Vendor;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProductFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Product::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // Daftar motif khas Karawo (opsional, agar terlihat nyata)
        $motifs = ['Pahangga', 'Bunga', 'Burung Maleo', 'Geometris', 'Krawang', 'Daun'];
        
        // Daftar bahan kain
        $bahans = ['Sutra', 'Katun', 'Voal', 'Satin', 'Linen'];

        // Kategori harus 'women' atau 'men' agar cocok dengan Route di web.php
        $kategori = $this->faker->randomElement(['women', 'men']);

        // Generate nama produk yang terdengar fashion
        $jenis = $kategori === 'women' ? 'Blouse' : 'Kemeja';
        $namaProduk = "$jenis Karawo Motif " . $this->faker->randomElement($motifs);

        return [
            // Membuat Vendor baru secara otomatis jika belum ada
            'vendor_id' => Vendor::factory(), 
            
            'nama' => $namaProduk,
            
            // Penting: Huruf kecil agar sesuai dengan filter controller ($category)
            'kategori' => $kategori, 
            
            'motif' => $this->faker->randomElement($motifs),
            'bahan' => $this->faker->randomElement($bahans),
            
            // Stok antara 0 sampai 100
            'stok' => $this->faker->numberBetween(0, 100),
            
            // Harga kelipatan 50.000 (contoh: 150000, 300000)
            'harga' => $this->faker->numberBetween(3, 20) * 50000,
            
            'deskripsi' => $this->faker->paragraph(3),
            
            // Default status aktif agar langsung muncul di halaman
            'status' => 'aktif', 
        ];
    }
}