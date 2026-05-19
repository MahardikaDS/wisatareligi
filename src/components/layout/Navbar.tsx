"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MapPin, BookOpen, Newspaper, Home, User } from "lucide-react";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { supabase } from "@/lib/supabase";

const navLinks = [
  { name: "Beranda", href: "/", icon: Home },
  { name: "Profil", href: "/profil", icon: User },
  { name: "Panduan", href: "/panduan", icon: BookOpen },
  { name: "Berita", href: "/berita", icon: Newspaper },
  { name: "Peta", href: "/peta", icon: MapPin },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [siteName, setSiteName] = useState("Makam Syaichona");
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Ambil nama website dari database
    const fetchSiteName = async () => {
      const { data } = await supabase.from('web_settings').select('nama_website').eq('id', 1).single();
      if (data?.nama_website) {
        // Ambil beberapa kata pertama saja agar muat di Navbar jika namanya terlalu panjang
        const words = data.nama_website.split(' ');
        if (words.length > 3) {
          // Cari kata yang mengandung "Syaichona" atau sekadar potong
          const shortName = data.nama_website.includes("Syaichona") ? "Makam Syaichona" : words.slice(0, 3).join(' ');
          setSiteName(shortName);
        } else {
          setSiteName(data.nama_website);
        }
      }
    };
    fetchSiteName();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <Link href="/" className="flex flex-col relative z-20">
            <span suppressHydrationWarning className="text-xl font-bold tracking-tight text-primary max-w-[200px] sm:max-w-xs truncate">
              {isMounted ? siteName : "Makam Syaichona"}
            </span>
            <span className="text-[10px] sm:text-xs text-muted-foreground font-semibold uppercase tracking-wider hidden sm:block">
              Pusat Informasi Religi
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-white/70 dark:bg-black/70 backdrop-blur-xl px-2 py-1.5 rounded-full border border-gray-200/60 dark:border-gray-800/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-foreground/70 hover:text-foreground hover:bg-gray-100/50 dark:hover:bg-gray-800/50"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-primary rounded-full -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <link.icon className="w-4 h-4" />
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 z-20">
            <ThemeToggle />

            {/* Mobile Menu Toggle */}
            <button
            className="md:hidden relative z-20 p-2 text-foreground/80 hover:text-foreground transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 bg-white/95 dark:bg-black/95 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 shadow-xl md:hidden overflow-hidden"
          >
            <nav className="flex flex-col px-4 py-6 space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-4 px-5 py-4 rounded-2xl text-base font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-primary text-white shadow-md shadow-primary/25"
                        : "text-foreground/70 bg-gray-50 dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-900 hover:text-foreground"
                    }`}
                  >
                    <link.icon className={`w-5 h-5 ${isActive ? "text-white" : "text-primary"}`} />
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
