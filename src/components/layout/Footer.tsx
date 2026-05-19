import Link from "next/link";
import { MapPin, Mail, Phone, MessageCircle, Globe, Share2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

// Next.js Server Component
export default async function Footer() {
  // Fetch pengaturan web secara server-side
  const { data: webSettings } = await supabase
    .from('web_settings')
    .select('*')
    .eq('id', 1)
    .single();

  const siteName = webSettings?.nama_website || "Makam Syaichona";
  const seoDescription = webSettings?.seo_deskripsi || "Platform resmi informasi pariwisata religi Makam Syaichona Moh. Kholil Bangkalan. Membantu peziarah menemukan panduan, sejarah, dan fasilitas dengan mudah.";
  const contactEmail = webSettings?.email_kontak || "info@makamsyaichona.com";
  const contactPhone = webSettings?.no_telepon || "(031) 123-4567";

  return (
    <footer className="bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-12 lg:col-span-5">
            <Link href="/" className="inline-block mb-6">
              <h2 className="text-2xl font-bold tracking-tight text-primary line-clamp-2">
                {siteName}
              </h2>
              <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider mt-2">
                Pusat Informasi Religi
              </p>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-md mb-6">
              {seoDescription}
            </p>
            <div className="flex items-center gap-4">
              <a href={`mailto:${contactEmail}`} className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors" title="Hubungi Kami">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors" title="Website Resmi">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors" title="Bagikan">
                <Share2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 lg:col-span-2 lg:col-start-7">
            <h3 className="text-base font-bold mb-6 text-foreground">Akses Cepat</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/profil" className="text-muted-foreground hover:text-primary transition-colors">
                  Profil & Sejarah
                </Link>
              </li>
              <li>
                <Link href="/panduan" className="text-muted-foreground hover:text-primary transition-colors">
                  Panduan Peziarah
                </Link>
              </li>
              <li>
                <Link href="/berita" className="text-muted-foreground hover:text-primary transition-colors">
                  Pusat Berita
                </Link>
              </li>
              <li>
                <Link href="/peta" className="text-muted-foreground hover:text-primary transition-colors">
                  Peta Fasilitas
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-8 lg:col-span-4">
            <h3 className="text-base font-bold mb-6 text-foreground">Kontak & Lokasi</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Jl. Kyai Kholil, Kademangan, Kec. Bangkalan, Kabupaten Bangkalan, Jawa Timur 69112
                </span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>{contactPhone}</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>{contactEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            &copy; {new Date().getFullYear()} Yayasan Makam Syaichona Kholil. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
