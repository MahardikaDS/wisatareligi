"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Tag, Share2, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function DetailBeritaPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const [article, setArticle] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      const { data, error } = await supabase
        .from('berita')
        .select('*')
        .eq('slug', resolvedParams.slug)
        .single();
        
      if (data) setArticle(data);
      setIsLoading(false);
    };
    fetchArticle();
  }, [resolvedParams.slug]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric", month: "long", year: "numeric"
    });
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh]">
        <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground font-medium animate-pulse">Memuat artikel...</p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh]">
        <h1 className="text-3xl font-bold mb-4 text-foreground">Artikel Tidak Ditemukan</h1>
        <p className="text-muted-foreground mb-6">Artikel yang Anda cari mungkin telah dihapus atau URL tidak valid.</p>
        <Link href="/berita" className="px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition-colors">
          Kembali ke Pusat Berita
        </Link>
      </div>
    );
  }

  return (
    <article className="flex-1 w-full bg-background pt-24 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        
        {/* Back Button */}
        <Link 
          href="/berita"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 
          Kembali ke Indeks Berita
        </Link>

        {/* Article Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full flex items-center gap-1.5">
              <Tag className="w-3 h-3" /> {article.kategori || "Umum"}
            </span>
            <span className="text-sm text-muted-foreground flex items-center gap-1.5 font-medium">
              <Calendar className="w-4 h-4" /> {formatDate(article.created_at)}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight text-foreground">
            {article.judul}
          </h1>
          
          <div className="flex items-center gap-4 border-t border-b border-gray-200 dark:border-gray-800 py-4 mt-8">
            <button className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">
              <Share2 className="w-4 h-4" /> Bagikan Artikel
            </button>
          </div>
        </motion.div>

        {/* Hero Image */}
        {article.url_gambar && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full rounded-[2rem] overflow-hidden mb-12 shadow-2xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex items-center justify-center"
          >
            <img 
              src={article.url_gambar} 
              alt={article.judul} 
              className="w-full h-auto max-h-[80vh] object-contain"
            />
          </motion.div>
        )}

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="prose prose-lg md:prose-xl dark:prose-invert max-w-none prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary prose-img:rounded-2xl"
          dangerouslySetInnerHTML={{ __html: article.konten }}
        />

      </div>
    </article>
  );
}
