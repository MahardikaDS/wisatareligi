import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: Request) {
  try {
    const { email, password, name, role } = await req.json();

    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json(
        { error: "Kunci Service Role Supabase (SUPABASE_SERVICE_ROLE_KEY) belum dikonfigurasi di server." }, 
        { status: 500 }
      );
    }

    // Inisialisasi Supabase Admin Client
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    );

    // 1. Buat user di Supabase Auth (Tanpa melogout akun saat ini)
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { name, role }
    });

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 });
    }

    // 2. Simpan profil admin ke tabel custom admin_profiles
    const { error: profileError } = await supabaseAdmin.from('admin_profiles').insert({
      id: authData.user.id,
      name,
      email,
      role,
      status: 'Aktif'
    });

    if (profileError) {
      // Jika profil gagal, kembalikan error
      return NextResponse.json({ error: profileError.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, user: authData.user });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
