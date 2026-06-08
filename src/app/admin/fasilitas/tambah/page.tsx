"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { ArrowLeft, Save, MapPin, Navigation, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

const MapPicker = dynamic(() => import("@/components/MapPicker"), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-800"><p className="text-sm font-bold text-muted-foreground animate-pulse">Memuat Peta Interaktif...</p></div>
});

export default function TambahFasilitasPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category: "Fasilitas Umum",
    desc: "",
    lat: "-7.046500",
    lng: "112.741000"
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return toast.error("Nama fasilitas wajib diisi!");

    setIsSubmitting(true);
    const loadingToast = toast.loading("Menyimpan titik peta...");
    try {
      const { error } = await supabase.from('fasilitas').insert([{
        nama: formData.name,
        deskripsi: formData.desc,
        kategori: formData.category,
        latitude: parseFloat(formData.lat),
        longitude: parseFloat(formData.lng)
      }]);

      if (error) throw error;
      toast.success("Titik fasilitas berhasil disimpan!", { id: loadingToast });
      router.push('/admin/fasilitas');
    } catch (error: any) {
      console.error(error);
      toast.error("Gagal menyimpan data: " + error.message, { id: loadingToast });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="max-w-4xl mx-auto w-full">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link 
          href="/admin/fasilitas"
          className="p-2.5 bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-xl text-muted-foreground hover:text-foreground transition-colors shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground">Tambah Titik Fasilitas</h1>
          <p className="text-muted-foreground mt-1 text-sm">Tambahkan lokasi baru ke dalam peta direktori.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0a0a0a] p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm mb-6">
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-4">
          <MapPin className="w-5 h-5 text-primary" /> Informasi Titik
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-foreground mb-2">Nama Fasilitas</label>
              <input 
                type="text" 
                placeholder="Contoh: Toilet Pria Area Selatan" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-foreground mb-2">Kategori</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium appearance-none cursor-pointer"
              >
                <option value="Semua">Pilih Kategori...</option>
                <option value="Religi">Religi & Ibadah</option>
                <option value="Makanan">Makanan & Minuman</option>
                <option value="Penginapan">Penginapan & Hotel</option>
                <option value="Transportasi">Transportasi & Parkir</option>
                <option value="Fasilitas Umum">Fasilitas Umum (Toilet, dll)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-foreground mb-2">Deskripsi Singkat</label>
              <textarea 
                rows={4}
                placeholder="Penjelasan singkat mengenai fasilitas ini..." 
                value={formData.desc}
                onChange={(e) => setFormData({...formData, desc: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm resize-none"
              />
            </div>
          </div>

          <div className="space-y-5">
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4">
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2 mb-4">
                <h3 className="text-sm font-bold text-primary">Koordinat Peta (GPS)</h3>
                <button 
                  type="button"
                  onClick={() => {
                    if (navigator.geolocation) {
                      navigator.geolocation.getCurrentPosition(
                        (position) => {
                          setFormData({
                            ...formData, 
                            lat: position.coords.latitude.toFixed(6), 
                            lng: position.coords.longitude.toFixed(6)
                          });
                          toast.success("Lokasi berhasil didapatkan!");
                        },
                        (error) => {
                          let errorMsg = "Tidak dapat mengambil lokasi.";
                          if (error.code === 1) errorMsg = "Izin lokasi ditolak oleh browser.";
                          else if (error.code === 2) errorMsg = "Sinyal lokasi tidak tersedia (Position Unavailable).";
                          else if (error.code === 3) errorMsg = "Waktu permintaan lokasi habis (Timeout).";
                          
                          toast.error(`${errorMsg} (${error.message})`);
                          console.error("GPS Error:", error);
                        },
                        {
                          enableHighAccuracy: true,
                          timeout: 15000,
                          maximumAge: 0
                        }
                      );
                    } else {
                      toast.error("Browser Anda tidak mendukung fitur deteksi lokasi.");
                    }
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary hover:bg-primary hover:text-white border border-primary/20 transition-colors rounded-lg text-xs font-bold w-fit"
                >
                  <Navigation className="w-3.5 h-3.5" /> Deteksi Lokasi
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-2">Latitude (Lintang)</label>
                  <input 
                    type="text" 
                    placeholder="-7.0465" 
                    value={formData.lat}
                    onChange={(e) => setFormData({...formData, lat: e.target.value})}
                    className="w-full px-4 py-2.5 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-2">Longitude (Bujur)</label>
                  <input 
                    type="text" 
                    placeholder="112.7410" 
                    value={formData.lng}
                    onChange={(e) => setFormData({...formData, lng: e.target.value})}
                    className="w-full px-4 py-2.5 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-mono text-sm"
                  />
                </div>
              </div>

              <div className="w-full h-64 bg-gray-200 dark:bg-gray-800 rounded-xl relative overflow-hidden group border border-gray-200 dark:border-gray-800 shadow-sm z-0">
                <MapPicker 
                  lat={parseFloat(formData.lat) || -7.046500} 
                  lng={parseFloat(formData.lng) || 112.741000} 
                  onChange={(lat, lng) => setFormData({...formData, lat, lng})}
                />
              </div>
              <p className="text-[11px] font-medium text-muted-foreground mt-3 text-center">
                Tip: Geser dan klik di sembarang tempat pada peta di atas untuk memindahkan pin lokasi.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Link href="/admin/fasilitas" className="px-6 py-3 bg-gray-100 dark:bg-gray-900 text-foreground font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-800 transition-all text-center">
          Batal
        </Link>
        <button disabled={isSubmitting} type="submit" className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-md shadow-primary/20 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed">
          {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
          {isSubmitting ? "Menyimpan..." : "Simpan Titik"}
        </button>
      </div>

    </form>
  );
}
