// File: resources/js/types/index.d.ts

export interface User {
    id: number;
    nama: string;
    email: string;
    role: 'user' | 'vendor' | 'admin' | 'kurir';
    foto?: string;
    no_hp?: string;
    alamat?: string;
}

export interface Vendor {
    id: number;
    user_id: number;
    nama_toko: string;
    pemilik: string;
    legalitas?: string;
    status: 'pending' | 'aktif' | 'ditolak';
}

export interface Product {
    id: number;
    vendor_id: number;
    nama: string;
    kategori?: string;
    motif?: string;
    bahan?: string;
    stok: number;
    harga: number;
    deskripsi?: string;
    status: 'pending' | 'aktif' | 'blokir';
    
    // Relasi Database
    images: ProductImage[];
    vendor?: Vendor;

    // --- PROPERTI FRONTEND TAMBAHAN (Dibuat di Controller) ---
    image?: string;          // FIX 1: URL gambar utama (string)
    originalPrice?: number;  // FIX 2: Harga coret (number)
    isNew?: boolean;         // FIX 3: Badge 'New' (boolean)
}

export interface ProductImage {
    id: number;
    product_id: number;
    url: string;
}

export type PageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & {
    auth: {
        user: User;
    };
};