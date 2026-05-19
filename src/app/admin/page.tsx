"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Newspaper, Eye, TrendingUp, MapPin, Users, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { id as localeId } from "date-fns/locale";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    berita: 0,
    fasilitas: 0,
    admin: 0
  });
  
  const [recentBerita, setRecentBerita] = useState<any[]>([]);
  const [activityLogs, setActivityLogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      
      // Fetch Counts
      const [
        { count: beritaCount },
        { count: fasilitasCount },
        { count: adminCount }
      ] = await Promise.all([
        supabase.from('berita').select('*', { count: 'exact', head: true }),
        supabase.from('fasilitas').select('*', { count: 'exact', head: true }),
        supabase.from('admin_profiles').select('*', { count: 'exact', head: true })
      ]);
      
      setStats({
        berita: beritaCount || 0,
        fasilitas: fasilitasCount || 0,
        admin: adminCount || 0
      });

      // Fetch Recent Berita
      const { data: beritaData } = await supabase
        .from('berita')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(3);
        
      if (beritaData) setRecentBerita(beritaData);

      // Fetch Activity Logs
      const { data: logsData } = await supabase
        .from('activity_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(4);
        
      if (logsData) setActivityLogs(logsData);

      setIsLoading(false);
    };

    fetchDashboardData();
  }, []);

  const STATS_DATA = [
    { title: "Berita Aktif", value: stats.berita, trend: "Live", icon: Newspaper, color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/30" },
    { title: "Titik Peta", value: stats.fasilitas, trend: "Live", icon: MapPin, color: "text-amber-500", bg: "bg-amber-100 dark:bg-amber-900/30" },
    { title: "Admin Terdaftar", value: stats.admin, trend: "Secure", icon: Users, color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-900/30" },
  ];

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-muted-foreground">
        <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
        <p className="font-medium animate-pulse">Menyiapkan dasbor Anda...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-foreground tracking-tight">Dashboard Ikhtisar</h1>
        <p className="text-muted-foreground mt-1">Selamat datang kembali! Berikut adalah ringkasan sistem hari ini.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {STATS_DATA.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 px-2.5 py-1 rounded-full">
                <TrendingUp className="w-3 h-3" /> {stat.trend}
              </span>
            </div>
            <div>
              <h3 className="text-4xl font-black text-foreground mb-1 tracking-tight">{stat.value}</h3>
              <p className="text-sm font-semibold text-muted-foreground">{stat.title}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Berita Terbaru</h2>
            <Link href="/admin/berita" className="text-sm font-semibold text-primary hover:underline">Lihat Semua</Link>
          </div>
          
          <div className="space-y-4">
            {recentBerita.length === 0 ? (
              <p className="text-center text-muted-foreground py-8 text-sm">Belum ada berita diterbitkan.</p>
            ) : (
              recentBerita.map((berita) => (
                <div key={berita.id} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-900 border border-gray-100 dark:border-gray-800/50 hover:border-gray-200 dark:hover:border-gray-800 transition-colors cursor-pointer group">
                  <div className="w-16 h-16 rounded-xl bg-gray-200 dark:bg-gray-800 flex-shrink-0 group-hover:scale-105 transition-transform overflow-hidden relative">
                    <img src={berita.url_gambar || 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&q=80&w=200'} alt={berita.judul} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm md:text-base truncate group-hover:text-primary transition-colors">{berita.judul}</h4>
                    <p className="text-xs text-muted-foreground mt-1">Diterbitkan {formatDistanceToNow(new Date(berita.created_at), { addSuffix: true, locale: localeId })}</p>
                  </div>
                  <div className="hidden sm:block px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full text-xs font-bold">
                    Publik
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm flex flex-col">
          <h2 className="text-xl font-bold mb-6">Aktivitas Sistem</h2>
          <div className="flex-1 border-l-2 border-gray-100 dark:border-gray-800 ml-3 space-y-8 relative py-2">
            
            {activityLogs.length === 0 ? (
              <div className="pl-6 pt-2">
                <p className="text-sm text-muted-foreground">Belum ada aktivitas tercatat.</p>
              </div>
            ) : (
              activityLogs.map((log) => {
                // Tentukan warna berdasarkan tipe aksi
                let colorClass = "bg-primary";
                if (log.action_type.toLowerCase().includes("peta")) colorClass = "bg-amber-500";
                if (log.action_type.toLowerCase().includes("login") || log.action_type.toLowerCase().includes("sistem")) colorClass = "bg-blue-500";
                if (log.action_type.toLowerCase().includes("hapus") || log.action_type.toLowerCase().includes("delete")) colorClass = "bg-red-500";

                return (
                  <div key={log.id} className="relative pl-6">
                    <div className={`absolute -left-[9px] top-1 w-4 h-4 ${colorClass} rounded-full border-4 border-white dark:border-[#0a0a0a]`}></div>
                    <p className="text-sm font-bold text-foreground">{log.action_type}</p>
                    <p className="text-xs text-muted-foreground mt-1">{log.description}</p>
                    <span className="text-[10px] font-bold text-gray-400 mt-2 block capitalize">
                      {formatDistanceToNow(new Date(log.created_at), { addSuffix: true, locale: localeId })}
                    </span>
                  </div>
                );
              })
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
