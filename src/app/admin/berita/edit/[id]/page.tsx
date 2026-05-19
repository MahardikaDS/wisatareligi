"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, UploadCloud, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

export default function EditBeritaPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    title: "",
    category: "Pengumuman",
    content: "",
  });
  
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      const { data, error } = await supabase.from('berita').select('*').eq('id', id).single();
      if (data) {
        setFormData({
          title: data.judul,
          category: data.kategori || "Umum",
          content: data.konten
        });
        setImagePreview(data.url_gambar);
      } else if (error) {
        console.error("Gagal memuat berita:", error);
        toast.error("Berita tidak ditemukan!");
        router.push("/admin/berita");
      }
      setIsLoading(false);
    };
    fetchArticle();
  }, [id, router]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  const createSlug = (text: string) => {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  const stripHtml = (html: string) => {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return toast.error("Judul artikel wajib diisi!");
    if (!formData.content) return toast.error("Konten artikel wajib diisi!");

    setIsSubmitting(true);
    const loadingToast = toast.loading("Memperbarui berita...");

    try {
      let imageUrl = imagePreview; // Default to existing image if no new file

      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('berita-images')
          .upload(fileName, imageFile);

        if (!uploadError && uploadData) {
          const { data: { publicUrl } } = supabase.storage
            .from('berita-images')
            .getPublicUrl(uploadData.path);
          imageUrl = publicUrl;
        }
      }

      const slug = createSlug(formData.title);
      const ringkasan = stripHtml(formData.content).substring(0, 150) + "...";

      const { error } = await supabase
        .from('berita')
        .update({
          judul: formData.title,
          slug: slug,
          konten: formData.content,
          ringkasan: ringkasan,
          url_gambar: imageUrl,
          kategori: formData.category
        })
        .eq('id', id);

      if (error) throw error;

      toast.success("Berita berhasil diperbarui!", { id: loadingToast });
      router.push("/admin/berita");

    } catch (error: any) {
      console.error(error);
      toast.error("Gagal memperbarui berita: " + error.message, { id: loadingToast });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-muted-foreground font-medium animate-pulse">Memuat data berita...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link 
          href="/admin/berita"
          className="p-2.5 bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-800 rounded-xl text-muted-foreground hover:text-foreground transition-colors shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground">Edit Berita</h1>
          <p className="text-muted-foreground mt-1 text-sm">Perbarui informasi artikel atau pengumuman.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Editor Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-[#0a0a0a] p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
              Informasi Dasar
            </h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Judul Artikel</label>
                <input 
                  type="text" 
                  required
                  placeholder="Masukkan judul yang menarik..." 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0a0a0a] p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Konten Artikel</h2>
              <span className="text-xs font-semibold text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">Ringkasan Otomatis</span>
            </div>
            
            <div className="space-y-4">
              <div className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
                {/* Real WYSIWYG Toolbar */}
                <div className="flex flex-wrap items-center gap-1 p-2 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                  <button type="button" onClick={() => document.execCommand('bold', false)} className="w-8 h-8 flex items-center justify-center font-bold hover:bg-white dark:hover:bg-black rounded-lg transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700 shadow-sm">B</button>
                  <button type="button" onClick={() => document.execCommand('italic', false)} className="w-8 h-8 flex items-center justify-center italic hover:bg-white dark:hover:bg-black rounded-lg transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700 shadow-sm">I</button>
                  <button type="button" onClick={() => document.execCommand('underline', false)} className="w-8 h-8 flex items-center justify-center underline hover:bg-white dark:hover:bg-black rounded-lg transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700 shadow-sm">U</button>
                  <div className="w-px h-5 bg-gray-300 dark:bg-gray-700 mx-1"></div>
                  <button type="button" onClick={() => document.execCommand('insertUnorderedList', false)} className="px-3 py-1.5 text-sm font-semibold hover:bg-white dark:hover:bg-black rounded-lg transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700 shadow-sm">Bullet List</button>
                  <button type="button" onClick={() => document.execCommand('insertOrderedList', false)} className="px-3 py-1.5 text-sm font-semibold hover:bg-white dark:hover:bg-black rounded-lg transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700 shadow-sm">Number List</button>
                  <div className="w-px h-5 bg-gray-300 dark:bg-gray-700 mx-1"></div>
                  <button type="button" onClick={() => document.execCommand('formatBlock', false, 'H1')} className="px-3 py-1.5 text-sm font-semibold hover:bg-white dark:hover:bg-black rounded-lg transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700 shadow-sm">Heading 1</button>
                  <button type="button" onClick={() => document.execCommand('formatBlock', false, 'H2')} className="px-3 py-1.5 text-sm font-semibold hover:bg-white dark:hover:bg-black rounded-lg transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700 shadow-sm">Heading 2</button>
                  <button type="button" onClick={() => document.execCommand('formatBlock', false, 'P')} className="px-3 py-1.5 text-sm font-semibold hover:bg-white dark:hover:bg-black rounded-lg transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700 shadow-sm">Paragraph</button>
                </div>
                
                {/* Content Editable Area acting like Microsoft Word */}
                <div 
                  contentEditable
                  className="w-full min-h-[400px] p-6 bg-white dark:bg-[#0a0a0a] outline-none text-sm leading-relaxed prose dark:prose-invert max-w-none focus:bg-gray-50/30 dark:focus:bg-gray-900/10 transition-colors"
                  onInput={(e) => setFormData({...formData, content: e.currentTarget.innerHTML})}
                  suppressContentEditableWarning
                  dangerouslySetInnerHTML={{ __html: formData.content }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Settings Area */}
        <div className="space-y-6">
          
          <div className="bg-white dark:bg-[#0a0a0a] p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <h2 className="text-lg font-bold mb-4">Gambar Utama (Cover)</h2>
            
            <div className="space-y-4">
              {imagePreview ? (
                <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 group shadow-sm">
                  <div 
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${imagePreview})` }}
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <button 
                      type="button"
                      onClick={() => { setImagePreview(null); setImageFile(null); }}
                      className="px-4 py-2 bg-red-500 text-white text-xs font-bold rounded-lg shadow-lg hover:bg-red-600 transition-colors"
                    >
                      Hapus Gambar
                    </button>
                  </div>
                </div>
              ) : (
                <label className="w-full h-48 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl flex flex-col items-center justify-center text-muted-foreground bg-gray-50 dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors cursor-pointer group">
                  <UploadCloud className="w-10 h-10 mb-3 opacity-40 group-hover:scale-110 group-hover:text-primary transition-all" />
                  <span className="text-sm font-semibold">Klik untuk Unggah Gambar</span>
                  <span className="text-xs mt-1 opacity-70">Format: JPG, PNG (Maks. 2MB)</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                </label>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-[#0a0a0a] p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <h2 className="text-lg font-bold mb-4">Pengaturan Publikasi</h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Kategori</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium appearance-none cursor-pointer"
                >
                  <option value="Pengumuman">Pengumuman</option>
                  <option value="Kegiatan">Kegiatan</option>
                  <option value="Infrastruktur">Infrastruktur</option>
                  <option value="Fasilitas">Fasilitas</option>
                </select>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                <button disabled={isSubmitting} type="submit" className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-md shadow-primary/20 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed">
                  {isSubmitting ? <span className="animate-spin text-xl">⏳</span> : <Save className="w-5 h-5" />}
                  {isSubmitting ? "Menyimpan..." : "Simpan Perubahan"}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </form>
  );
}
