"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Map as MapIcon, MapPin, Navigation, Search, Coffee, Car, BookOpen, Droplets, Bed, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

const PublicMapViewer = dynamic(() => import("@/components/PublicMapViewer"), {
  ssr: false,
  loading: () => <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900"><Loader2 className="w-8 h-8 animate-spin text-primary mb-4" /><p className="font-bold text-muted-foreground animate-pulse">Memuat Peta Interaktif...</p></div>
});

const CATEGORIES = ["Semua", "Religi", "Makanan", "Penginapan", "Transportasi"];

function BusIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 6v6" />
      <path d="M15 6v6" />
      <path d="M2 12h19.6" />
      <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
      <circle cx="7" cy="18" r="2" />
      <path d="M9 18h5" />
      <circle cx="16" cy="18" r="2" />
    </svg>
  )
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "Transportasi": return Car;
    case "Religi": return Navigation;
    case "Makanan": return Coffee;
    case "Penginapan": return Bed;
    default: return MapPin;
  }
};

export default function PetaPage() {
  const [activeFacility, setActiveFacility] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [facilities, setFacilities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFacilities = async () => {
      const { data, error } = await supabase.from('fasilitas').select('*').order('created_at', { ascending: false });
      if (data) {
        setFacilities(data);
        if (data.length > 0) setActiveFacility(data[0].id);
      }
      setIsLoading(false);
    };
    fetchFacilities();
  }, []);

  const filteredFacilities = facilities.filter(f => {
    const matchesSearch = f.nama.toLowerCase().includes(searchQuery.toLowerCase()) || (f.deskripsi && f.deskripsi.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "Semua" || f.kategori === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex-1 w-full bg-background pt-24 pb-16 flex flex-col">
      
      {/* Page Header */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mb-8 shrink-0">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <MapIcon className="w-4 h-4" />
            Navigasi Kawasan
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-foreground">
            Peta Fasilitas Peziarah
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Cari dan temukan titik lokasi penting di area makam. Anda dapat menyaring berdasarkan kategori untuk mencari makanan, penginapan, dan lainnya.
          </p>
        </motion.div>
      </section>

      {/* Main Map Content */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mb-8 flex flex-col lg:flex-row gap-6 lg:h-[700px]">
        
        {/* Sidebar Directory */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full lg:w-[420px] bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-xl flex flex-col h-[600px] lg:h-full shrink-0"
        >
          <div className="p-6 border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-foreground">
              <Navigation className="w-5 h-5 text-primary" /> Direktori Lokasi
            </h2>
            
            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text"
                placeholder="Cari fasilitas (Cth: Wudhu, Parkir)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-sm"
              />
            </div>

            {/* Category Filter Badges */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar -mx-2 px-2">
              {CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setActiveFacility(null); // Reset detail card on category switch
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors border ${
                    selectedCategory === category 
                      ? "bg-primary border-primary text-white" 
                      : "bg-white dark:bg-black border-gray-200 dark:border-gray-800 text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          {/* List Of Facilities */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scroll-smooth">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-10">
                <Loader2 className="w-8 h-8 animate-spin text-primary mb-3" />
                <p className="text-muted-foreground text-sm font-medium">Memuat lokasi...</p>
              </div>
            ) : filteredFacilities.map((facility) => {
              const isActive = activeFacility === facility.id;
              const IconComponent = getCategoryIcon(facility.kategori);
              return (
                <button
                  key={facility.id}
                  onClick={() => setActiveFacility(facility.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-start gap-4 ${
                    isActive 
                      ? "bg-primary text-white border-primary shadow-lg shadow-primary/25 scale-[1.02]" 
                      : "bg-white dark:bg-black border-gray-100 dark:border-gray-800 hover:border-primary/30 hover:bg-primary/5"
                  }`}
                >
                  <div className={`mt-0.5 p-2 rounded-xl shrink-0 ${isActive ? "bg-white/20" : "bg-gray-100 dark:bg-gray-800 text-muted-foreground"}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-bold text-sm ${isActive ? "text-white" : "text-foreground"}`}>{facility.nama}</h3>
                    <p className={`text-[11px] font-semibold mt-1 uppercase tracking-wider ${isActive ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                      {facility.kategori}
                    </p>
                  </div>
                </button>
              );
            })}
            
            {!isLoading && filteredFacilities.length === 0 && (
              <div className="text-center py-10 text-muted-foreground">
                <MapPin className="w-10 h-10 mx-auto mb-3 opacity-20" />
                <p>Fasilitas tidak ditemukan.</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Map View Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full h-[500px] lg:h-full bg-muted/30 border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden relative shadow-inner group z-0"
        >
          <PublicMapViewer 
            facilities={filteredFacilities} 
            activeFacilityId={activeFacility} 
            onMarkerClick={(id) => setActiveFacility(id)} 
          />

          {/* Map Overlay Badge */}
          <div className="absolute top-6 right-6 bg-white/90 dark:bg-black/90 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200 dark:border-gray-800 shadow-sm text-xs font-bold text-primary flex items-center gap-2 pointer-events-none z-[1000]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Kategori: {selectedCategory}
          </div>

          {/* Floating Detail Card (Simulates marker click response) */}
          <AnimatePresence mode="wait">
            {activeFacility && (
              <motion.div 
                key={activeFacility}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-6 left-6 right-6 lg:left-auto lg:w-80 bg-white/95 dark:bg-black/95 backdrop-blur-xl border border-gray-200 dark:border-gray-800 p-6 rounded-[2rem] shadow-2xl z-[1000]"
              >
                {facilities.map(f => {
                  if (f.id === activeFacility) {
                    const IconComponent = getCategoryIcon(f.kategori);
                    return (
                      <div key={f.id}>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
                            <IconComponent className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="font-bold text-lg leading-tight text-foreground">{f.nama}</h4>
                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{f.kategori}</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                          {f.deskripsi}
                        </p>
                        <a 
                          href={`https://www.google.com/maps/dir/?api=1&destination=${f.latitude},${f.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3 bg-gray-100 dark:bg-gray-900 hover:bg-primary hover:text-white transition-all duration-300 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                        >
                          <Navigation className="w-4 h-4" /> Buka di Google Maps
                        </a>
                      </div>
                    );
                  }
                  return null;
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </section>
    </div>
  );
}
