// File: resources/js/Layouts/MainLayout.tsx

import React, { ReactNode } from 'react';
import Header from '@/Components/Header'; // <-- Pastikan path ini benar!
import Footer from '@/Components/Footer'; // (Asumsi Anda punya Footer.tsx)

interface Props {
  children: ReactNode;
}

export default function MainLayout({ children }: Props) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      
      {/* 1. HEADER DIPANGGIL DI SINI */}
      <Header /> 
      
      {/* 2. Isi Halaman (Home, Produk, dll.) */}
      <main className="flex-grow">
        {children}
      </main>

      {/* 3. FOOTER DIPANGGIL DI SINI */}
      <Footer />
      
    </div>
  );
}