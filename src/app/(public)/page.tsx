"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowRight, Map, Book, Info } from "lucide-react";

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <main className="flex-1 flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center pt-24 overflow-hidden">
        {/* Background Image / Pattern (Dummy/Stock) */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background/60 to-background z-10 backdrop-blur-[2px]" />
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.2 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full h-full object-cover dark:opacity-10 bg-[url('/images/masjid.jpg')] bg-cover bg-center"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="container relative z-10 px-4 sm:px-6 lg:px-8 mx-auto flex flex-col items-center text-center max-w-5xl">
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8 border border-primary/20 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            Sistem Informasi Resmi
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-8 leading-[1.1]">
            Panduan Ziarah <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-500">
              Makam Syaichona Kholil
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed">
            Pusat informasi lengkap untuk memudahkan perjalanan spiritual Anda.
            Temukan profil, panduan adab, dan rute lokasi secara interaktif.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link
              href="/panduan"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-1 duration-300">
              Mulai Panduan <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/peta"
              className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-black text-foreground border-2 border-gray-200 dark:border-gray-800 rounded-full font-semibold hover:bg-gray-50 dark:hover:bg-gray-900 transition-all flex items-center justify-center gap-2 hover:-translate-y-1 duration-300">
              Lihat Fasilitas Peta <Map className="w-5 h-5" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Quick Links Section */}
      <section className="py-24 bg-muted/40 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Akses Cepat Informasi</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Kami merangkum semua informasi esensial yang paling dibutuhkan
              oleh peziarah sebelum dan selama berkunjung.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Sejarah & Profil",
                desc: "Mengenal lebih dekat sosok ulama besar Madura, Syaichona Moh. Kholil Bangkalan.",
                icon: Info,
                href: "/profil",
                color: "text-blue-600 dark:text-blue-400",
                bg: "bg-blue-100/50 dark:bg-blue-900/30 border-blue-200/50",
              },
              {
                title: "Adab & Tata Tertib",
                desc: "Panduan berziarah, aturan pakaian, dan etika yang berlaku di area makam.",
                icon: Book,
                href: "/panduan",
                color: "text-amber-600 dark:text-amber-400",
                bg: "bg-amber-100/50 dark:bg-amber-900/30 border-amber-200/50",
              },
              {
                title: "Peta Fasilitas",
                desc: "Cari lokasi parkir, tempat wudhu, toilet, dan sentra oleh-oleh dengan mudah.",
                icon: Map,
                href: "/peta",
                color: "text-primary",
                bg: "bg-green-100/50 dark:bg-green-900/30 border-green-200/50",
              },
            ].map((item, idx) => (
              <motion.div variants={itemVariants} key={idx} className="h-full">
                <Link
                  href={item.href}
                  className="group p-8 rounded-[2rem] border border-gray-200 dark:border-gray-800 bg-white dark:bg-black hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-2 flex flex-col h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gray-50 to-transparent dark:from-gray-900 rounded-bl-full opacity-50 group-hover:scale-110 transition-transform duration-500" />

                  <div
                    className={`w-16 h-16 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center mb-8 border group-hover:scale-110 transition-transform duration-500 relative z-10`}>
                    <item.icon className="w-8 h-8" />
                  </div>

                  <h3 className="text-2xl font-bold mb-4 relative z-10">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed flex-grow relative z-10">
                    {item.desc}
                  </p>

                  <div className="mt-8 flex items-center text-sm font-semibold text-foreground relative z-10 group-hover:text-primary transition-colors">
                    Pelajari Lebih Lanjut
                    <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
