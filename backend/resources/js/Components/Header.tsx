import React from 'react';
import { Link, usePage } from '@inertiajs/react'; // <--- PENTING: Pakai Link
import { ShoppingBag, Search, Menu, User, Heart, LogOut, LayoutDashboard, Store, Truck } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/Components/ui/dropdown-menu';
import { Button } from '@/Components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/Components/ui/avatar';
import { PageProps } from '@/types'; // Pastikan file types/index.d.ts ada

export default function Header() {
  // Ambil user dari props global Inertia (bukan dari props manual)
  const { auth } = usePage<PageProps>().props;
  const user = auth.user;

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo dengan Link */}
          <Link href={route('home')} className="text-2xl font-bold tracking-widest text-gray-900 hover:text-red-600 transition-colors">
            KARAWOHUB
          </Link>

          {/* Menu Desktop */}
          <nav className="hidden lg:flex gap-8">
            <Link href={route('home')} className="text-sm font-medium hover:text-red-600 transition-colors">Home</Link>
            <Link href={route('products.women')} className="text-sm font-medium hover:text-red-600 transition-colors">Women</Link>
            <Link href={route('products.men')} className="text-sm font-medium hover:text-red-600 transition-colors">Men</Link>
            <Link href={route('products.sale')} className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors">Sale</Link>
          </nav>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            {user ? (
               <DropdownMenu>
                 <DropdownMenuTrigger asChild>
                   <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                     <Avatar>
                       <AvatarImage src={user.foto} />
                       <AvatarFallback>U</AvatarFallback>
                     </Avatar>
                   </Button>
                 </DropdownMenuTrigger>
                 <DropdownMenuContent align="end">
                   <DropdownMenuLabel>{user.nama}</DropdownMenuLabel>
                   
                   {/* Contoh Link Logout dengan method POST */}
                   <DropdownMenuItem asChild>
                     <Link href={route('logout')} method="post" as="button" className="w-full text-left text-red-600">
                        Log Out
                     </Link>
                   </DropdownMenuItem>
                 </DropdownMenuContent>
               </DropdownMenu>
            ) : (
               <Link href={route('login')}>
                 <Button>Login</Button>
               </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}