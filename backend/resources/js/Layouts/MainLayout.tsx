import React, { ReactNode } from 'react';
import Header from '@/Components/Header'; // Pastikan path ini benar
import Footer from '@/Components/Footer'; // Pastikan path ini benar

interface Props {
    children: ReactNode;
}

export default function MainLayout({ children }: Props) {
    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Header selalu muncul */}
            <Header /> 
            
            {/* Konten Halaman Berubah-ubah di sini */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer selalu muncul */}
            <Footer />
        </div>
    );
}