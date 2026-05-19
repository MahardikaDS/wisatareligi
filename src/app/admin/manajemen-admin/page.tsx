"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Shield, User, Trash2, X, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { toast } from "react-hot-toast";

export default function ManajemenAdminPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  // Data admin
  const [admins, setAdmins] = useState<any[]>([]);

  // Form states
  const [newAdmin, setNewAdmin] = useState({ name: "", email: "", password: "", role: "admin" });

  const fetchAdmins = async () => {
    setIsFetching(true);
    const { data, error } = await supabase.from('admin_profiles').select('*').order('created_at', { ascending: false });
    if (!error && data) {
      setAdmins(data);
    }
    setIsFetching(false);
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/admin/create-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAdmin)
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || "Gagal membuat admin");
      }

      toast.success("Admin berhasil ditambahkan!");
      setIsModalOpen(false);
      setNewAdmin({ name: "", email: "", password: "", role: "admin" });
      fetchAdmins();
    } catch (error: any) {
      toast.error("Error: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus akses untuk ${name}?`)) return;
    
    const loadingToast = toast.loading("Menghapus admin...");
    try {
      const response = await fetch('/api/admin/delete-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || "Gagal menghapus admin");
      }

      setAdmins(admins.filter(a => a.id !== id));
      toast.success(`${name} berhasil dihapus dari sistem.`, { id: loadingToast });
    } catch (error: any) {
      toast.error("Gagal menghapus: " + error.message, { id: loadingToast });
    }
  };

  const filteredAdmins = admins.filter(a => 
    a.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    a.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground">Manajemen Pengguna</h1>
          <p className="text-muted-foreground mt-1 text-sm">Kelola akses Superadmin dan Admin untuk mengoperasikan sistem.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-md shadow-primary/20 shrink-0 hover:-translate-y-0.5"
        >
          <Plus className="w-5 h-5" />
          Tambah Admin
        </button>
      </div>

      {/* Tabel Data */}
      <div className="bg-white dark:bg-[#0a0a0a] rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <div className="p-5 border-b border-gray-200 dark:border-gray-800">
          <div className="relative max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text"
              placeholder="Cari nama atau email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50/50 dark:bg-gray-900/50 text-muted-foreground font-semibold">
              <tr>
                <th className="px-6 py-4">Pengguna</th>
                <th className="px-6 py-4">Tingkat Akses</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {isFetching ? (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-muted-foreground">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-primary" /> Memuat data...
                  </td>
                </tr>
              ) : filteredAdmins.map((admin) => (
                <tr key={admin.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {admin.name?.charAt(0) || "U"}
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{admin.name}</p>
                        <p className="text-xs text-muted-foreground">{admin.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {admin.role === "superadmin" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-bold border border-amber-200 dark:border-amber-800/50">
                        <Shield className="w-3 h-3" /> Superadmin
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold border border-blue-200 dark:border-blue-800/50">
                        <User className="w-3 h-3" /> Admin
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-green-600 dark:text-green-400 text-xs font-bold">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                      {admin.status || "Aktif"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleDelete(admin.id, admin.name)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors opacity-100 focus:opacity-100">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              
              {!isFetching && filteredAdmins.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-muted-foreground">
                    Tidak ada admin ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah Admin */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-3xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
                <div>
                  <h3 className="text-lg font-bold text-foreground">Tambah Pengguna Baru</h3>
                  <p className="text-xs text-muted-foreground mt-1">Buat kredensial login untuk pengelola sistem.</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddAdmin} className="p-6 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">Nama Lengkap</label>
                  <input required value={newAdmin.name} onChange={(e)=>setNewAdmin({...newAdmin, name: e.target.value})} type="text" className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="Cth: Ahmad Fulan" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">Alamat Email</label>
                  <input required value={newAdmin.email} onChange={(e)=>setNewAdmin({...newAdmin, email: e.target.value})} type="email" className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="email@contoh.com" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">Kata Sandi</label>
                  <input required value={newAdmin.password} onChange={(e)=>setNewAdmin({...newAdmin, password: e.target.value})} type="password" minLength={6} className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="Minimal 6 karakter" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">Tingkat Akses (Role)</label>
                  <select value={newAdmin.role} onChange={(e)=>setNewAdmin({...newAdmin, role: e.target.value})} className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none font-medium">
                    <option value="admin">Admin Biasa</option>
                    <option value="superadmin">Superadmin</option>
                  </select>
                </div>

                <div className="pt-4 mt-6 border-t border-gray-100 dark:border-gray-800 flex justify-end gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-sm font-bold text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors">
                    Batal
                  </button>
                  <button type="submit" disabled={isLoading} className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary/90 transition-all shadow-md shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed">
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
                    {isLoading ? "Memproses..." : "Buat Akun"}
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
