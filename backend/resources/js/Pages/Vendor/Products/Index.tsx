import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Package, Plus, Search, MoreVertical, Edit, Trash2, Eye } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/Components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/Components/ui/dropdown-menu';
import VendorLayout from '@/Layouts/VendorLayout'; 
import { Product as ProductType } from '@/types'; // Menggunakan alias ProductType untuk menghindari konflik

// --- TIPE DATA YANG DIHARAPKAN DARI VENDOR DASHBOARD CONTROLLER ---
interface ProductData extends ProductType {
    // Tambahan yang dimuat oleh Controller untuk tampilan list
    image: string; 
    sold: number;
}

interface Props {
    products: {
        data: ProductData[];
        // ... pagination links
        links: any[]; 
    };
}


const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; className: string }> = {
        aktif: { label: 'Active', className: 'bg-green-100 text-green-700' },
        pending: { label: 'Pending Review', className: 'bg-yellow-100 text-yellow-700' },
        blokir: { label: 'Blocked', className: 'bg-red-100 text-red-700' },
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <Badge className={config.className}>{config.label}</Badge>;
};


export default function ProductIndex({ products }: Props) {

    // Fungsi untuk menghapus produk
    const handleDelete = (productId: number) => {
        if (confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
            // Mengirim request DELETE ke endpoint API
            router.delete(route('vendor.products.destroy', productId), {
                onSuccess: () => {
                    // Refresh halaman setelah sukses delete
                   router.reload({ preserveState: true } as any); 
                },
                onError: () => {
                    alert('Failed to delete product. Please try again.');
                }
            });
        }
    };
    
    return (
        // Gunakan VendorLayout sebagai pembungkus
        <VendorLayout title="Products" activeRouteName="vendor.products.index"> 
            <Head title="My Products" />

            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2">My Products</h1>
                    <p className="text-gray-600">Manage your product catalog</p>
                </div>
                
                {/* Tombol Tambah Produk */}
                <Link href={route('vendor.products.create')}>
                    <Button className="bg-red-600 hover:bg-red-700 text-white">
                        <Plus className="w-5 h-5 mr-2" />
                        Add New Product
                    </Button>
                </Link>
            </div>

            {/* Search Bar */}
            <div className="mb-6">
                <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input placeholder="Search products..." className="pl-10" />
                </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-lg border">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Stock</TableHead>
                                <TableHead>Sold</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.data.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={product.image}
                                                alt={product.nama}
                                                className="w-12 h-12 object-cover rounded"
                                            />
                                            <span className="font-medium">{product.nama}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-red-600 font-medium">
                                        Rp {(product.harga || 0).toLocaleString('id-ID')}
                                    </TableCell>
                                    <TableCell className={product.stok === 0 ? 'text-red-600 font-medium' : 'text-gray-700'}>
                                        {product.stok}
                                    </TableCell>
                                    <TableCell>{product.sold}</TableCell>
                                    <TableCell>{getStatusBadge(product.status)}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="sm">
                                                    <MoreVertical className="w-4 h-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                
                                                {/* View (Link ke detail produk) */}
                                                <DropdownMenuItem asChild>
                                                    <Link href={route('vendor.products.show', product.id)} className="flex items-center">
                                                        <Eye className="w-4 h-4 mr-2" /> View
                                                    </Link>
                                                </DropdownMenuItem>
                                                
                                                {/* Edit */}
                                                <DropdownMenuItem asChild>
                                                    <Link href={route('vendor.products.edit', product.id)} className="flex items-center">
                                                        <Edit className="w-4 h-4 mr-2" /> Edit
                                                    </Link>
                                                </DropdownMenuItem>
                                                
                                                {/* Delete (Menggunakan fungsi handleDelete) */}
                                                <DropdownMenuItem className="text-red-600 flex items-center" onClick={() => handleDelete(product.id)}>
                                                    <Trash2 className="w-4 h-4 mr-2" /> Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                
                {/* TODO: Tambahkan Pagination links di sini */}

            </div>
        </VendorLayout>
    );
}