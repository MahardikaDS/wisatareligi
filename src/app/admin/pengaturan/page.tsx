"use client";

import { useState, useEffect } from "react";
import { Save, User, Globe, Shield, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function PengaturanPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("akun");

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Profile States
  const [userId, setUserId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Password States
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Web Settings States
  const [webSettings, setWebSettings] = useState({
    nama_website: "",
    seo_deskripsi: "",
    email_kontak: "",
    no_telepon: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        setUserId(session.user.id);
        setEmail(session.user.email || "");

        const { data: profile } = await supabase
          .from("admin_profiles")
          .select("name")
          .eq("id", session.user.id)
          .single();

        if (profile) {
          setName(profile.name);
        } else {
          setName(session.user.email?.split("@")[0] || "Admin");
        }

        // Fetch web settings
        const { data: webData } = await supabase
          .from("web_settings")
          .select("*")
          .eq("id", 1)
          .single();
        if (webData) {
          setWebSettings({
            nama_website: webData.nama_website,
            seo_deskripsi: webData.seo_deskripsi,
            email_kontak: webData.email_kontak,
            no_telepon: webData.no_telepon,
          });
        }
      } else {
        router.push("/login");
      }
      setIsLoading(false);
    };

    fetchProfile();
  }, [router]);

  const handleSaveProfile = async () => {
    if (!name.trim()) return toast.error("Nama tidak boleh kosong!");
    setIsSaving(true);

    try {
      const response = await fetch("/api/admin/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, name }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Gagal menyimpan profil");
      }

      toast.success("Profil berhasil diperbarui!");
    } catch (error: any) {
      toast.error("Gagal menyimpan profil: " + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSavePassword = async () => {
    if (newPassword.length < 6)
      return toast.error("Kata sandi minimal 6 karakter.");
    if (newPassword !== confirmPassword)
      return toast.error("Konfirmasi kata sandi tidak cocok!");

    setIsSaving(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setIsSaving(false);

    if (error) {
      toast.error("Gagal mengubah kata sandi: " + error.message);
    } else {
      toast.success("Kata sandi berhasil diubah!");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

  const handleSaveWebSettings = async () => {
    setIsSaving(true);

    const { error } = await supabase
      .from("web_settings")
      .update(webSettings)
      .eq("id", 1);

    setIsSaving(false);

    if (error) {
      toast.error("Gagal menyimpan konfigurasi web: " + error.message);
    } else {
      toast.success("Konfigurasi website berhasil disimpan!");
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
        <p className="font-medium animate-pulse">Memuat pengaturan...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
          Pengaturan Sistem
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Kelola konfigurasi website, keamanan, dan preferensi akun Anda.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Sidebar Nav */}
        <div className="w-full md:w-64 shrink-0 space-y-1">
          <button
            onClick={() => setActiveTab("akun")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-bold ${activeTab === "akun" ? "bg-primary text-white shadow-md shadow-primary/20" : "text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-900 hover:text-foreground"}`}>
            <User className="w-4 h-4" /> Profil Admin
          </button>
          <button
            onClick={() => setActiveTab("keamanan")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-bold ${activeTab === "keamanan" ? "bg-primary text-white shadow-md shadow-primary/20" : "text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-900 hover:text-foreground"}`}>
            <Shield className="w-4 h-4" /> Keamanan & Kata Sandi
          </button>
          <button
            onClick={() => setActiveTab("umum")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-bold ${activeTab === "umum" ? "bg-primary text-white shadow-md shadow-primary/20" : "text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-900 hover:text-foreground"}`}>
            <Globe className="w-4 h-4" /> Info Website
          </button>
        </div>

        {/* Settings Content Area */}
        <div className="flex-1">
          {activeTab === "akun" && (
            <div className="bg-white dark:bg-[#0a0a0a] p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-lg font-bold mb-6 border-b border-gray-200 dark:border-gray-800 pb-4">
                Profil Administrator
              </h2>

              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary text-3xl font-black border border-primary/20">
                  {name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg">{name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{email}</p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Alamat Email Login
                  </label>
                  <input
                    type="email"
                    value={email}
                    disabled
                    className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl text-muted-foreground text-sm cursor-not-allowed"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Email login tidak dapat diubah secara langsung demi alasan
                    keamanan.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-md shadow-primary/20 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed">
                  {isSaving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  Simpan Profil
                </button>
              </div>
            </div>
          )}

          {activeTab === "keamanan" && (
            <div className="bg-white dark:bg-[#0a0a0a] p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-lg font-bold mb-6 border-b border-gray-200 dark:border-gray-800 pb-4">
                Ubah Kata Sandi
              </h2>

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-2">
                      Kata Sandi Baru
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Minimal 6 karakter"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-2">
                      Konfirmasi Sandi Baru
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ketik ulang sandi baru"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  onClick={handleSavePassword}
                  disabled={isSaving}
                  className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-md shadow-primary/20 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed">
                  {isSaving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  Perbarui Kata Sandi
                </button>
              </div>
            </div>
          )}

          {activeTab === "umum" && (
            <div className="bg-white dark:bg-[#0a0a0a] p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-lg font-bold mb-6 border-b border-gray-200 dark:border-gray-800 pb-4">
                Informasi Utama Website
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Nama Website
                  </label>
                  <input
                    type="text"
                    value={webSettings.nama_website}
                    onChange={(e) =>
                      setWebSettings({
                        ...webSettings,
                        nama_website: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    Deskripsi Singkat (SEO Meta)
                  </label>
                  <textarea
                    rows={3}
                    value={webSettings.seo_deskripsi}
                    onChange={(e) =>
                      setWebSettings({
                        ...webSettings,
                        seo_deskripsi: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm resize-none"></textarea>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-2">
                      Email Kontak Publik
                    </label>
                    <input
                      type="email"
                      value={webSettings.email_kontak}
                      onChange={(e) =>
                        setWebSettings({
                          ...webSettings,
                          email_kontak: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-foreground mb-2">
                      Nomor Telepon Publik
                    </label>
                    <input
                      type="text"
                      value={webSettings.no_telepon}
                      onChange={(e) =>
                        setWebSettings({
                          ...webSettings,
                          no_telepon: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  onClick={handleSaveWebSettings}
                  disabled={isSaving}
                  className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-md shadow-primary/20 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed">
                  {isSaving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  Simpan Konfigurasi Web
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
