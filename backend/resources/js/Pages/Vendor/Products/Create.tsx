import React, { FormEventHandler } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Plus, DollarSign, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Textarea } from '@/Components/ui/textarea';
import VendorLayout from '@/Layouts/VendorLayout';

export default function ProductCreate() {
    
    // Inisialisasi Inertia Form Hook
    const { data, setData, post, processing, errors } = useForm({
        nama: '',
        motif: '',
        bahan: '',
        kategori: 'Pria', 
        stok: 1,
        harga: 0,
        deskripsi: '',
        images: [] as File[], // Untuk multiple file upload
    });

    // Handler untuk file upload
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            // Mengubah FileList menjadi array
            setData('images', Array.from(e.target.files)); 
        }
    };

    // Handle Submit
    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        
        // Mengirim request POST ke VendorProductController@store
        // Inertia secara otomatis mengirim data dalam format multipart/form-data karena ada File/Blob.
        post(route('vendor.products.store'));
    };

    const categories = ['Pria', 'Wanita', 'Aksesoris'];

    return (
        <VendorLayout title="Add New Product" activeRouteName="vendor.products.create">
            <Head title="Add New Product" />

            <div className="max-w-3xl">
                <Link href={route('vendor.products.index')} className="inline-flex items-center text-sm text-gray-500 hover:text-red-600 mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Product List
                </Link>

                <h1 className="text-3xl font-bold mb-6">Add New Product</h1>
                
                <form onSubmit={submit} className="bg-white p-8 rounded-lg shadow-md space-y-6">

                    {/* General Details */}
                    <h2 className="text-xl font-semibold border-b pb-3 mb-4 text-red-600">Product Information</h2>
                    
                    {/* Nama Produk */}
                    <div>
                        <Label htmlFor="nama">Product Name *</Label>
                        <Input
                            id="nama"
                            value={data.nama}
                            onChange={(e) => setData('nama', e.target.value)}
                            className="mt-1"
                        />
                        {errors.nama && <p className="text-red-500 text-xs mt-1">{errors.nama}</p>}
                    </div>
                    
                    {/* Kategori */}
                    <div>
                        <Label htmlFor="kategori">Category *</Label>
                        <select
                            id="kategori"
                            value={data.kategori}
                            onChange={(e) => setData('kategori', e.target.value)}
                            className="w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-red-500 focus:ring-red-500"
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                        {errors.kategori && <p className="text-red-500 text-xs mt-1">{errors.kategori}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Motif */}
                        <div>
                            <Label htmlFor="motif">Motif</Label>
                            <Input
                                id="motif"
                                value={data.motif}
                                onChange={(e) => setData('motif', e.target.value)}
                                className="mt-1"
                                placeholder="Batik Tulis, Tenun, etc."
                            />
                            {errors.motif && <p className="text-red-500 text-xs mt-1">{errors.motif}</p>}
                        </div>
                        
                        {/* Bahan */}
                        <div>
                            <Label htmlFor="bahan">Bahan</Label>
                            <Input
                                id="bahan"
                                value={data.bahan}
                                onChange={(e) => setData('bahan', e.target.value)}
                                className="mt-1"
                                placeholder="Katun, Sutra, etc."
                            />
                            {errors.bahan && <p className="text-red-500 text-xs mt-1">{errors.bahan}</p>}
                        </div>
                    </div>

                    {/* Pricing & Inventory */}
                    <h2 className="text-xl font-semibold border-b pb-3 mb-4 pt-4 text-red-600">Pricing and Inventory</h2>
                    
                    <div className="grid grid-cols-2 gap-4">
                        {/* Harga */}
                        <div>
                            <Label htmlFor="harga">Price (IDR) *</Label>
                            <div className="relative mt-1">
                                <span className="absolute left-3 top-2.5 text-gray-500 font-medium">Rp</span>
                                <Input
                                    id="harga"
                                    type="number"
                                    value={data.harga}
                                    onChange={(e) => setData('harga', parseInt(e.target.value) || 0)}
                                    className="pl-10"
                                    min="0"
                                />
                            </div>
                            {errors.harga && <p className="text-red-500 text-xs mt-1">{errors.harga}</p>}
                        </div>

                        {/* Stok */}
                        <div>
                            <Label htmlFor="stok">Stock Quantity *</Label>
                            <Input
                                id="stok"
                                type="number"
                                value={data.stok}
                                onChange={(e) => setData('stok', parseInt(e.target.value) || 0)}
                                className="mt-1"
                                min="1"
                            />
                            {errors.stok && <p className="text-red-500 text-xs mt-1">{errors.stok}</p>}
                        </div>
                    </div>

                    {/* Deskripsi */}
                    <div>
                        <Label htmlFor="deskripsi">Description</Label>
                        <Textarea
                            id="deskripsi"
                            rows={4}
                            value={data.deskripsi}
                            onChange={(e) => setData('deskripsi', e.target.value)}
                            className="mt-1"
                            placeholder="Detail produk, cara perawatan, ukuran..."
                        />
                        {errors.deskripsi && <p className="text-red-500 text-xs mt-1">{errors.deskripsi}</p>}
                    </div>

                    {/* Image Upload Section */}
                    <h2 className="text-xl font-semibold border-b pb-3 mb-4 pt-4 text-red-600">Product Images</h2>
                    <div className="border-2 border-dashed border-gray-300 p-8 text-center rounded-lg cursor-pointer hover:border-red-500 transition">
                        <ImageIcon className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                        <p className="text-gray-600 text-sm mb-4">Drag 'n' drop files here, or click to select files (Max 5)</p>
                        
                        {/* Input file yang tersembunyi */}
                        <Input 
                            type="file" 
                            multiple 
                            className="hidden" 
                            id="image-upload" 
                            onChange={handleImageChange}
                        />
                        <Label htmlFor="image-upload" className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition">
                            Browse Files
                        </Label>
                        
                        {errors.images && <p className="text-red-500 text-xs mt-3">{errors.images}</p>}

                        {/* Preview Gambar yang Di-upload */}
                        {data.images.length > 0 && (
                            <div className="mt-4 grid grid-cols-5 gap-2">
                                {data.images.map((file, index) => (
                                    <div key={index} className="relative aspect-square overflow-hidden rounded-md border">
                                        <img src={URL.createObjectURL(file)} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>


                    {/* Submit Button */}
                    <div className="pt-6">
                        <Button
                            type="submit"
                            className="w-full bg-red-600 hover:bg-red-700 h-11 text-base font-bold shadow-lg shadow-red-200"
                            disabled={processing}
                        >
                            {processing ? (
                                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            ) : (
                                <Plus className="w-5 h-5 mr-2" />
                            )}
                            Save Product
                        </Button>
                    </div>

                </form>
            </div>
        </VendorLayout>
    );
}