"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BookOpen, ShieldCheck, Shirt, VolumeX, Trash2, Bus, Car, Navigation, Loader2, Map as MapIcon } from "lucide-react";
import dynamic from "next/dynamic";
import { supabase } from "@/lib/supabase";

const PublicMapViewer = dynamic(() => import("@/components/PublicMapViewer"), {
  ssr: false,
  loading: () => <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900"><Loader2 className="w-8 h-8 animate-spin text-primary mb-4" /><p className="font-bold text-muted-foreground animate-pulse">Memuat Peta Interaktif...</p></div>
});

export default function PanduanPage() {
  const [facilities, setFacilities] = useState<any[]>([]);

  useEffect(() => {
    const fetchFacilities = async () => {
      const { data } = await supabase.from('fasilitas').select('*');
      if (data) {
        setFacilities(data);
      }
    };
    fetchFacilities();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="flex-1 w-full bg-background pt-24 pb-0">
      {/* Page Header */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mb-16">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            <ShieldCheck className="w-4 h-4" />
            Aturan & Panduan
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-foreground">
            Panduan Peziarah
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Demi kenyamanan, ketertiban, dan kekhusyukan bersama, mohon perhatikan adab serta informasi rute berikut sebelum Anda berziarah.
          </p>
        </motion.div>
      </section>

      {/* Tata Tertib Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mb-24">
        <div className="flex items-center gap-3 mb-10 justify-center md:justify-start">
          <BookOpen className="w-8 h-8 text-primary" />
          <h2 className="text-3xl font-bold text-foreground">Adab & Tata Tertib</h2>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Rule 1 */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-black p-8 rounded-[2rem] border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500" />
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-8">
              <Shirt className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">Berpakaian Sopan</h3>
            <p className="text-muted-foreground leading-relaxed">
              Diwajibkan mengenakan pakaian yang menutup aurat, bersih, dan rapi. Bagi peziarah perempuan, sangat disarankan mengenakan kerudung atau mukena saat memasuki area dalam makam.
            </p>
          </motion.div>

          {/* Rule 2 */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-black p-8 rounded-[2rem] border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:shadow-accent/5 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent/10 to-transparent rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500" />
            <div className="w-16 h-16 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mb-8">
              <VolumeX className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">Menjaga Ketenangan</h3>
            <p className="text-muted-foreground leading-relaxed">
              Harap menjaga lisan, menonaktifkan nada dering ponsel, dan tidak membuat kegaduhan. Jaga kesunyian demi menghormati dan tidak mengganggu kekhusyukan peziarah lainnya.
            </p>
          </motion.div>

          {/* Rule 3 */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-black p-8 rounded-[2rem] border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500" />
            <div className="w-16 h-16 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-8">
              <Trash2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">Menjaga Kebersihan</h3>
            <p className="text-muted-foreground leading-relaxed">
              Dilarang membuang sampah sembarangan atau mencoret-coret area bangunan cagar budaya. Buanglah sampah pada puluhan tempat sampah yang telah disediakan di setiap sudut area.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Informasi Rute & Transportasi Section */}
      <section className="bg-muted/30 py-24 border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex items-center gap-3 mb-12 justify-center md:justify-start">
            <Navigation className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-foreground">Rute & Transportasi</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Transport Info Cards */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-black p-8 rounded-[2rem] flex flex-col sm:flex-row gap-6 items-start border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-2xl flex items-center justify-center shrink-0">
                  <Car className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">Kendaraan Pribadi</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Bila dari arah Surabaya, Anda bisa melewati Jembatan Suramadu. Setelah keluar tol Suramadu, lurus ke arah utara menuju jalan utama Bangkalan. Ikuti petunjuk arah jalan raya menuju "Makam Syaichona Kholil" di area Kademangan.
                  </p>
                  <div className="inline-flex items-center px-4 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-semibold text-foreground">
                    Tersedia Parkir Mobil (Rp 5.000)
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-black p-8 rounded-[2rem] flex flex-col sm:flex-row gap-6 items-start border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center shrink-0">
                  <Bus className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">Rombongan Bus</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Untuk bus besar (kapasitas 50+ kursi) disarankan masuk melalui jalur lingkar timur Bangkalan untuk menghindari kemacetan tengah kota. Area makam memiliki lapangan parkir khusus bus wisata yang sangat luas di sisi utara.
                  </p>
                  <div className="inline-flex items-center px-4 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-semibold text-foreground">
                    Tersedia Parkir Bus (Rp 15.000)
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Interactive Map & Link */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6"
            >
              <div className="relative w-full h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white dark:border-gray-900 z-0">
                <PublicMapViewer 
                  facilities={facilities} 
                  activeFacilityId={null} 
                  onMarkerClick={() => {}} 
                />
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  Ingin melihat daftar lengkap penginapan, kuliner, dan fasilitas lainnya?
                </p>
                <a 
                  href="/peta"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:-translate-y-1"
                >
                  <MapIcon className="w-5 h-5" />
                  Buka Peta Interaktif Lengkap
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
