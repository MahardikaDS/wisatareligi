"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Search, Filter, Edit, Trash2, MapPin, Coffee, Bed, Navigation, Car, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import ConfirmDialog from "@/components/ConfirmDialog";

export default function ManajemenFasilitasPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [facilities, setFacilities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null);

  const fetchFacilities = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("fasilitas")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Gagal mengambil data:", error);
    } else {
      setFacilities(data || []);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  const handleDelete = async (id: string) => {
    const loadingToast = toast.loading("Menghapus fasilitas...");
    const { error } = await supabase.from("fasilitas").delete().eq("id", id);
    
    if (error) {
      toast.error("Gagal menghapus fasilitas: " + error.message, { id: loadingToast });
    } else {
      toast.success("Fasilitas berhasil dihapus!", { id: loadingToast });
      setFacilities(facilities.filter(f => f.id !== id));
    }
    setDeleteTarget(null);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Transportasi": return <Car className="w-5 h-5" />;
      case "Religi": return <Navigation className="w-5 h-5" />;
      case "Makanan": return <Coffee className="w-5 h-5" />;
      case "Penginapan": return <Bed className="w-5 h-5" />;
      default: return <MapPin className="w-5 h-5" />;
    }
  };

  const filteredFacilities = facilities.filter(facility => 
    facility.nama?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground">Manajemen Peta & Fasilitas</h1>
          <p className="text-muted-foreground mt-1 text-sm">Kelola titik lokasi fasilitas untuk direktori peta interaktif.</p>
        </div>
        <Link 
          href="/admin/fasilitas/tambah"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
        >
          <Plus className="w-5 h-5" />
          Tambah Titik Baru
        </Link>
      </div>

      {/* Table Controls */}
      <div className="bg-white dark:bg-[#0a0a0a] p-4 rounded-t-3xl border border-b-0 border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:w-96">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Cari fasilitas..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-lg text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
          <Filter className="w-4 h-4" /> Filter
        </button>
      </div>

      {/* Data Table */}
      <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-b-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-800">
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Nama Fasilitas</th>
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Kategori</th>
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Koordinat Peta (Lat, Lng)</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-muted-foreground uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <Loader2 className="w-8 h-8 animate-spin text-primary mb-3" />
                      <p className="text-muted-foreground font-medium">Memuat data fasilitas...</p>
                    </div>
                  </td>
                </tr>
              ) : filteredFacilities.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        {getCategoryIcon(item.kategori)}
                      </div>
                      <div className="font-bold text-sm text-foreground">{item.nama}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-foreground border border-gray-200 dark:border-gray-700">
                      {item.kategori}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-mono text-muted-foreground">
                    {item.latitude}, {item.longitude}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-100 transition-opacity">
                      <Link 
                        href={`/admin/fasilitas/edit/${item.id}`}
                        title="Edit Titik" 
                        className="p-2 text-muted-foreground hover:text-blue-500 transition-colors bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm hover:shadow-md"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      <button 
                        onClick={() => setDeleteTarget({ id: item.id, name: item.nama })}
                        title="Hapus Titik" 
                        className="p-2 text-muted-foreground hover:text-red-500 transition-colors bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm hover:shadow-md"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              
              {!isLoading && filteredFacilities.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <MapPin className="w-8 h-8 text-muted-foreground mb-3 opacity-20" />
                      <p className="text-muted-foreground font-medium">Tidak ada fasilitas yang ditemukan.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Info */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between text-sm text-muted-foreground bg-gray-50/30 dark:bg-gray-900/30">
          <div>Menampilkan <span className="font-bold text-foreground">{filteredFacilities.length}</span> fasilitas</div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg opacity-50 cursor-not-allowed font-semibold">Sebelumnya</button>
            <button className="px-4 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg opacity-50 cursor-not-allowed font-semibold shadow-sm">Selanjutnya</button>
          </div>
        </div>

      </div>

      {/* Custom Confirm Dialog */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Hapus Fasilitas?"
        message={`Titik "${deleteTarget?.name}" akan dihapus permanen dari peta dan tidak dapat dikembalikan.`}
        confirmLabel="Ya, Hapus"
        onConfirm={() => deleteTarget && handleDelete(deleteTarget.id)}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
