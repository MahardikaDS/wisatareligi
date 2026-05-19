"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Search, Filter, Edit, Trash2, Eye, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import ConfirmDialog from "@/components/ConfirmDialog";

export default function ManajemenBeritaPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [articles, setArticles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);

  const fetchArticles = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("berita")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Gagal mengambil data:", error);
    } else {
      setArticles(data || []);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleDelete = async (id: string) => {
    const loadingToast = toast.loading("Menghapus berita...");
    const { error } = await supabase.from("berita").delete().eq("id", id);
    
    if (error) {
      toast.error("Gagal menghapus berita: " + error.message, { id: loadingToast });
    } else {
      toast.success("Berita berhasil dihapus!", { id: loadingToast });
      setArticles(articles.filter(a => a.id !== id));
    }
    setDeleteTarget(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric", month: "short", year: "numeric"
    });
  };

  const filteredArticles = articles.filter(article => 
    article.judul?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground">Manajemen Berita</h1>
          <p className="text-muted-foreground mt-1 text-sm">Kelola artikel, pengumuman, dan kegiatan.</p>
        </div>
        <Link 
          href="/admin/berita/tambah"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
        >
          <Plus className="w-5 h-5" />
          Tulis Berita
        </Link>
      </div>

      {/* Table Controls */}
      <div className="bg-white dark:bg-[#0a0a0a] p-4 rounded-t-3xl border border-b-0 border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:w-96">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Cari judul berita..." 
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
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Judul Berita</th>
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Kategori</th>
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Tanggal</th>
                <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-muted-foreground uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <Loader2 className="w-8 h-8 animate-spin text-primary mb-3" />
                      <p className="text-muted-foreground font-medium">Memuat data berita...</p>
                    </div>
                  </td>
                </tr>
              ) : filteredArticles.map((article) => (
                <tr key={article.id} className="hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gray-200 dark:bg-gray-800 overflow-hidden flex-shrink-0 border border-gray-100 dark:border-gray-800 flex items-center justify-center text-xs text-muted-foreground">
                        {article.url_gambar ? (
                          <div 
                            className="w-full h-full bg-cover bg-center"
                            style={{ backgroundImage: `url(${article.url_gambar})` }}
                          />
                        ) : (
                          "No Img"
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-foreground line-clamp-1 max-w-[300px] xl:max-w-md">{article.judul}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">/{article.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                      {article.kategori || "Umum"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground font-medium whitespace-nowrap">
                    {formatDate(article.created_at)}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      Publik
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-100 transition-opacity">
                      <Link 
                        href={`/berita/${article.slug}`} 
                        target="_blank" 
                        title="Lihat di Web"
                        className="p-2 text-muted-foreground hover:text-primary transition-colors bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm hover:shadow-md"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link 
                        href={`/admin/berita/edit/${article.id}`}
                        title="Edit Berita" 
                        className="p-2 text-muted-foreground hover:text-blue-500 transition-colors bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm hover:shadow-md"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      <button 
                        onClick={() => setDeleteTarget({ id: article.id, title: article.judul })}
                        title="Hapus Berita" 
                        className="p-2 text-muted-foreground hover:text-red-500 transition-colors bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm hover:shadow-md"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              
              {!isLoading && filteredArticles.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <Search className="w-8 h-8 text-muted-foreground mb-3 opacity-20" />
                      <p className="text-muted-foreground font-medium">Tidak ada berita yang ditemukan.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Info */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between text-sm text-muted-foreground bg-gray-50/30 dark:bg-gray-900/30">
          <div>Menampilkan <span className="font-bold text-foreground">{filteredArticles.length}</span> berita</div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg opacity-50 cursor-not-allowed font-semibold">Sebelumnya</button>
            <button className="px-4 py-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors font-semibold shadow-sm opacity-50 cursor-not-allowed">Selanjutnya</button>
          </div>
        </div>
      </div>

      {/* Custom Confirm Dialog */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Hapus Berita?"
        message={`Berita "${deleteTarget?.title}" akan dihapus permanen dan tidak dapat dikembalikan.`}
        confirmLabel="Ya, Hapus"
        onConfirm={() => deleteTarget && handleDelete(deleteTarget.id)}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
