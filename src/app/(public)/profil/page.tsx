"use client";

import { motion } from "framer-motion";
import { BookOpen, Map, Clock, Star, Landmark } from "lucide-react";

export default function ProfilPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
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
            <BookOpen className="w-4 h-4" />
            Mengenal Lebih Dekat
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-foreground">
            Profil & Sejarah
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Menelusuri jejak langkah, dedikasi, dan karomah Syaichona Moh. Kholil, serta perkembangan kawasan religi Bangkalan.
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Biografi Singkat */}
          <motion.div 
            {...fadeIn}
            className="lg:col-span-7 space-y-10"
          >
            <div className="relative h-[300px] sm:h-[450px] w-full rounded-3xl overflow-hidden shadow-2xl group">
              {/* Dummy Image for Biografi */}
              <div 
                className="w-full h-full bg-[url('https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&q=80')] bg-cover bg-center transition-transform hover:scale-105 duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <h3 className="text-2xl font-bold mb-2">Mahaguru Ulama Nusantara</h3>
                <p className="text-white/80 text-base">Pusat keilmuan Islam nusantara di masa lampau</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-foreground">
                <Star className="w-8 h-8 text-accent" />
                Biografi Singkat
              </h2>
              <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground leading-relaxed space-y-6">
                <p>
                  Syaichona Moh. Kholil lahir pada 11 Jumadil Akhir 1235 H (sekitar tahun 1820 M) di Kemayoran, Bangkalan. Beliau dikenal sebagai <strong>Mahaguru Ulama Nusantara</strong>, di mana banyak tokoh-tokoh besar pendiri Nahdlatul Ulama (NU), seperti Hadratus Syaikh KH. Hasyim Asy'ari dan KH. Wahab Chasbullah, pernah berguru kepada beliau.
                </p>
                <p>
                  Semenjak kecil, beliau telah menunjukkan kecerdasan dan kedalaman ilmu agama. Perjalanan intelektualnya membentang dari pesantren-pesantren di Jawa hingga ke Haramain (Makkah dan Madinah). Beliau tidak hanya mengajarkan ilmu syariat (fiqih, tauhid), tetapi juga menjadi panutan sejati dalam ilmu tasawuf dan kehidupan sosial bermasyarakat.
                </p>
                <p>
                  Hingga akhir hayatnya, dedikasi Syaichona Kholil dalam mencetak kader ulama sangat besar pengaruhnya terhadap penyebaran Islam berhaluan Ahlussunnah wal Jama'ah di Indonesia. Karya dan karomahnya masih dirasakan oleh jutaan umat Islam hingga hari ini.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Sejarah Kawasan Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="bg-muted/30 border border-gray-200 dark:border-gray-800 rounded-[2rem] p-8 sticky top-28">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-foreground">
                <Landmark className="w-6 h-6 text-primary" />
                Sejarah Kawasan
              </h3>
              
              <div className="relative border-l-2 border-gray-200 dark:border-gray-800 ml-3 space-y-10 mt-6">
                
                {/* Timeline Item 1 */}
                <div className="relative pl-8">
                  <div className="absolute -left-[17px] top-1 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-black border-4 border-primary text-primary shadow-sm">
                    <Clock className="w-3 h-3" />
                  </div>
                  <h4 className="text-lg font-bold text-primary mb-2">Awal Mula</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Area ini awalnya merupakan tempat Syaichona Kholil mendirikan surau sederhana untuk mengajar dan membina para santrinya yang datang dari berbagai pelosok Nusantara.
                  </p>
                </div>

                {/* Timeline Item 2 */}
                <div className="relative pl-8">
                  <div className="absolute -left-[17px] top-1 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-black border-4 border-accent text-accent shadow-sm">
                    <Map className="w-3 h-3" />
                  </div>
                  <h4 className="text-lg font-bold text-accent mb-2">Pembangunan Masjid</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Seiring bertambahnya peziarah dan santri dari tahun ke tahun, masjid besar dan fasilitas pendukung mulai dibangun di sekitar area makam. Arsitektur masjid ini memadukan nilai tradisional dengan sentuhan fungsional modern.
                  </p>
                </div>

                {/* Timeline Item 3 */}
                <div className="relative pl-8">
                  <div className="absolute -left-[17px] top-1 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-black border-4 border-blue-500 text-blue-500 shadow-sm">
                    <BookOpen className="w-3 h-3" />
                  </div>
                  <h4 className="text-lg font-bold text-blue-500 mb-2">Kawasan Religi Terpadu</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Kini, area makam Syaichona Kholil telah ditetapkan sebagai cagar budaya religi dan dikelola secara terintegrasi. Fasilitas publik seperti area parkir bus, sentra suvenir, dan pusat kuliner melengkapi kelengkapan kawasan ini.
                  </p>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
