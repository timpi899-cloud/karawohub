import React, { ReactNode } from 'react';
import Header from '@/Components/Header'; // Pastikan casing (C) benar
import Footer from '@/Components/Footer'; // Buat komponen Footer.tsx jika belum ada

interface Props {
  children: ReactNode;
}

export default function MainLayout({ children }: Props) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      
      <Header /> 
      
      <main className="flex-grow">
        {children}
      </main>

      <Footer />
      
    </div>
  );
}