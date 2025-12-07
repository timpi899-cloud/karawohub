import React from 'react';
import { Link, usePage } from '@inertiajs/react'; 
import { ShoppingBag, Search, Menu, User, Heart, LogOut, LayoutDashboard, Store, Truck } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/Components/ui/dropdown-menu';
import { Button } from '@/Components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/Components/ui/avatar';
import { PageProps } from '@/types'; 

export default function Header() {
    const { auth } = usePage<PageProps>().props;
    const user = auth?.user; // Safe check

    const getInitials = (name: string) => {
        return name
          ? name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
          : 'U';
    };

    return (
        <header className="bg-white border-b sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-20">
              
              <Link href={route('home')} className="text-2xl font-bold tracking-widest text-gray-900 hover:text-red-600 transition-colors">
                KARAWOHUB
              </Link>

              <nav className="hidden lg:flex gap-8">
                <Link href={route('home')} className="text-sm font-medium hover:text-red-600 transition-colors">Home</Link>
                <Link href={route('products.women')} className="text-sm font-medium hover:text-red-600 transition-colors">Women</Link>
                <Link href={route('products.men')} className="text-sm font-medium hover:text-red-600 transition-colors">Men</Link>
                <Link href={route('products.sale')} className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors">Sale</Link>
              </nav>

              <div className="flex items-center gap-4">
                <button className="p-2 hover:text-red-600 transition-colors" aria-label="Search">
                   <Search className="w-5 h-5" />
                </button>

                <Link href={route('favorites')} className="hidden md:block p-2 hover:text-red-600 transition-colors">
                   <Heart className="w-5 h-5" />
                </Link>

                {user ? (
                   <DropdownMenu>
                     <DropdownMenuTrigger asChild>
                       <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                         <Avatar className="h-10 w-10 border-2 border-transparent hover:border-red-100 transition-all">
                           <AvatarImage src={user.foto ? `/storage/${user.foto}` : ''} alt={user.nama} />
                           <AvatarFallback className="bg-red-50 text-red-600">
                             {getInitials(user.nama)}
                           </AvatarFallback>
                         </Avatar>
                       </Button>
                     </DropdownMenuTrigger>
                     <DropdownMenuContent className="w-56" align="end" forceMount>
                       <DropdownMenuLabel className="font-normal">
                         <div className="flex flex-col space-y-1">
                           <p className="text-sm font-medium leading-none">{user.nama}</p>
                           <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                         </div>
                       </DropdownMenuLabel>
                       <DropdownMenuSeparator />
                       
                       {user.role === 'admin' && (
                         <DropdownMenuItem asChild>
                           <Link href={route('admin.dashboard')} className="cursor-pointer">
                             <LayoutDashboard className="w-4 h-4 mr-2" /> Admin Panel
                           </Link>
                         </DropdownMenuItem>
                       )}
                       
                       {(user.role === 'vendor' || user.role === 'admin') && (
                         <DropdownMenuItem asChild>
                           <Link href={route('vendor.dashboard')} className="cursor-pointer">
                             <Store className="w-4 h-4 mr-2" /> Vendor Dashboard
                           </Link>
                         </DropdownMenuItem>
                       )}

                       {(user.role === 'kurir' || user.role === 'admin') && (
                         <DropdownMenuItem asChild>
                           <Link href={route('courier.dashboard')} className="cursor-pointer">
                             <Truck className="w-4 h-4 mr-2" /> Courier App
                           </Link>
                         </DropdownMenuItem>
                       )}

                       <DropdownMenuItem asChild>
                         <Link href={route('account')} className="cursor-pointer">
                           <User className="w-4 h-4 mr-2" /> My Account
                         </Link>
                       </DropdownMenuItem>
                       
                       <DropdownMenuSeparator />
                       
                       <DropdownMenuItem asChild className="text-red-600 focus:text-red-600">
                         <Link href={route('logout')} method="post" as="button" className="w-full cursor-pointer flex items-center">
                           <LogOut className="w-4 h-4 mr-2" /> Log out
                         </Link>
                       </DropdownMenuItem>
                     </DropdownMenuContent>
                   </DropdownMenu>
                ) : (
                   <Link href={route('login')}>
                     <Button variant="ghost" size="icon" className="hover:text-red-600">
                       <User className="w-5 h-5" />
                     </Button>
                   </Link>
                )}

                <Link href={route('cart')}>
                  <Button variant="ghost" size="icon" className="relative hover:text-red-600">
                    <ShoppingBag className="w-5 h-5" />
                    <span className="absolute top-1 right-1 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                      2
                    </span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </header>
      );
}