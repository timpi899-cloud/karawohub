import React, { FormEventHandler, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';

// Import UI Components (Pastikan path ini sesuai struktur folder Anda)
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Checkbox } from '@/Components/ui/checkbox';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  // 1. Setup Inertia Form Hook
  const { data, setData, post, processing, errors, reset } = useForm({
    email: '',
    password: '',
    remember: false,
  });

  // 2. Handle Submit ke Backend Laravel
  const submit: FormEventHandler = (e) => {
    e.preventDefault();

    // Ini akan mengirim POST request ke route('login') di Laravel
    post(route('login'), {
      onFinish: () => reset('password'), // Reset password field jika gagal/selesai
    });
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      <Head title="Login - KarawoHub" />

      {/* --- LEFT SIDE: Image Overlay --- */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-red-700 to-red-900 overflow-hidden">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1610048616223-4499c1afc20b?q=80&w=1080"
          alt="Karawo Fashion"
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-multiply"
        />

        {/* Decorative Circles */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-red-800 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000" />

        {/* Text Content */}
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-white p-12 text-center">
          <Link href="/" className="mb-8 hover:scale-105 transition-transform">
            <h1 className="text-6xl font-extrabold tracking-widest drop-shadow-md">
              KARAWOHUB
            </h1>
          </Link>
          <p className="text-xl max-w-lg text-red-50 font-light leading-relaxed">
            Pusat marketplace fashion Karawo terintegrasi.
            Hubungkan keindahan tradisi Gorontalo dengan dunia digital.
          </p>
        </div>
      </div>

      {/* --- RIGHT SIDE: Login Form --- */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 lg:p-16">
        <div className="max-w-md w-full mx-auto">

          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center text-sm text-gray-500 hover:text-red-600 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Beranda
          </Link>

          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Selamat Datang</h2>
            <p className="text-gray-500 mt-2">Masuk ke akun anda untuk melanjutkan</p>
          </div>

          {/* Global Error Alert (Misal: Akun tidak ditemukan) */}
          {Object.keys(errors).length > 0 && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block">Gagal Masuk</span>
                <span className="opacity-90">Email atau password yang anda masukkan salah.</span>
              </div>
            </div>
          )}

          <form onSubmit={submit} className="space-y-6">

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative group">
                <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400 group-focus-within:text-red-600 transition-colors" />
                <Input
                  id="email"
                  type="email"
                  placeholder="contoh@email.com"
                  className="pl-10 h-11 border-gray-200 focus:border-red-600 focus:ring-red-100"
                  value={data.email}
                  onChange={(e) => setData('email', e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-red-600 hover:text-red-700 hover:underline"
                >
                  Lupa password?
                </Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400 group-focus-within:text-red-600 transition-colors" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pl-10 pr-10 h-11 border-gray-200 focus:border-red-600 focus:ring-red-100"
                  value={data.password}
                  onChange={(e) => setData('password', e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password}</p>}
            </div>

            {/* Remember Me */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                checked={data.remember}
                // Tambahkan ': boolean' atau ': any' setelah parameter checked
                onCheckedChange={(checked: boolean) => setData('remember', checked)}
                className="data-[state=checked]:bg-red-600 data-[state=checked]:border-red-600"
              />
              <label
                htmlFor="remember"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-600"
              >
                Ingat saya di perangkat ini
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 h-12 text-lg font-bold shadow-lg shadow-red-200 transition-all hover:scale-[1.01]"
              disabled={processing}
            >
              {processing ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Memproses...</span>
                </div>
              ) : (
                'Masuk Sekarang'
              )}
            </Button>
          </form>

          {/* Footer / Register Link */}
          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-gray-600 mb-4">Belum memiliki akun?</p>
            <Link href={route('register')}>
              <Button variant="outline" className="w-full border-red-600 text-red-600 hover:bg-red-50 h-11 font-semibold">
                Daftar Akun Baru
              </Button>
            </Link>
          </div>

          <div className="mt-8 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} KarawoHub. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}