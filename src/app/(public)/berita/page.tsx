"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Newspaper, Calendar, ArrowRight, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function BeritaPage() {
  const [articles, setArticles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      const { data, error } = await supabase
        .from("berita")
        .select("*")
        .order("created_at", { ascending: false });
      
      if (!error && data) {
        setArticles(data);
      }
      setIsLoading(false);
    };

    fetchArticles();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric", month: "long", year: "numeric"
    });
  };
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="flex-1 w-full bg-background pt-24 pb-24">
      {/* Page Header */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mb-16">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            <Newspaper className="w-4 h-4" />
            Pusat Informasi
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-foreground">
            Berita & Pengumuman
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Dapatkan pembaruan terbaru mengenai kegiatan, pembangunan fasilitas, dan informasi penting lainnya seputar area Makam Syaichona Kholil.
          </p>
        </motion.div>
      </section>

      {/* Berita List */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {isLoading ? (
            <div className="col-span-full flex flex-col items-center justify-center py-24">
              <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground font-medium animate-pulse">Memuat berita terbaru...</p>
            </div>
          ) : articles.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-24">
              <Newspaper className="w-16 h-16 text-muted-foreground opacity-20 mb-4" />
              <p className="text-muted-foreground font-medium text-lg">Belum ada berita yang dipublikasikan.</p>
            </div>
          ) : articles.map((article) => (
            <motion.div variants={itemVariants} key={article.id} className="h-full">
              <Link 
                href={`/berita/${article.slug}`}
                className="group flex flex-col h-full bg-white dark:bg-black rounded-[2rem] border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-2"
              >
                {/* Thumbnail */}
                <div className="relative h-56 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                  <div 
                    className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url(${article.url_gambar || 'https://images.unsplash.com/photo-1542382156909-9ae37b3f56fd?q=80&w=800&auto=format&fit=crop'})` }}
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 bg-white/90 dark:bg-black/90 backdrop-blur-sm text-primary text-xs font-bold rounded-full shadow-sm">
                      {article.kategori || "Umum"}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 font-medium">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(article.created_at)}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {article.judul}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
                    {article.ringkasan}
                  </p>
                  
                  <div className="flex items-center text-sm font-semibold text-primary mt-auto">
                    Baca Selengkapnya
                    <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Pagination / Load More Dummy */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex justify-center"
        >
          <button className="px-8 py-4 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-all duration-300 flex items-center gap-2">
            Muat Lebih Banyak Berita
          </button>
        </motion.div>
      </section>
    </div>
  );
}
