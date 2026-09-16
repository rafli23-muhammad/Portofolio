/**
 * Supabase Client & Helper Functions
 * Website Portofolio Muhammad Rafli
 * 
 * PANDUAN PENGISIAN KREDENSIAL:
 * 1. Buka https://supabase.com dan masuk ke Dashboard Proyek Anda.
 * 2. Masuk ke Project Settings -> API.
 * 3. Salin 'Project URL' dan masukkan ke SUPABASE_URL di bawah ini.
 * 4. Salin 'anon' / 'public' Key dan masukkan ke SUPABASE_ANON_KEY di bawah ini.
 */

const SUPABASE_CONFIG = {
    url: "https://tiesjabbmqedcmsczygx.supabase.co",
    anonKey: "sb_publishable_r_zdw_rlz1PRTRNkI_XVWA_FRI4pbV2"
};

// Cek apakah konfigurasi sudah diisi oleh pengguna
function isSupabaseConfigured() {
    return (
        SUPABASE_CONFIG.url &&
        SUPABASE_CONFIG.anonKey &&
        !SUPABASE_CONFIG.url.includes("YOUR_SUPABASE_URL") &&
        !SUPABASE_CONFIG.anonKey.includes("YOUR_SUPABASE_ANON_KEY")
    );
}

// Inisialisasi Supabase Client
let _supabaseClient = null;
function getSupabase() {
    if (!isSupabaseConfigured()) {
        console.warn("Supabase belum dikonfigurasi. Silakan isi URL dan Anon Key di supabase-client.js");
        return null;
    }
    if (!_supabaseClient && window.supabase) {
        const cleanUrl = SUPABASE_CONFIG.url.replace(/\/rest\/v1\/?\.?$/, "").replace(/\/+$/, "");
        _supabaseClient = window.supabase.createClient(cleanUrl, SUPABASE_CONFIG.anonKey);
    }
    return _supabaseClient;
}

/**
 * Otentikasi: Login Admin
 */
async function loginAdmin(email, password) {
    const sb = getSupabase();
    if (!sb) throw new Error("Kredensial Supabase belum diisi di supabase-client.js");
    
    const { data, error } = await sb.auth.signInWithPassword({
        email: email.trim(),
        password: password
    });

    if (error) throw error;
    return data;
}

/**
 * Otentikasi: Logout Admin
 */
async function logoutAdmin() {
    const sb = getSupabase();
    if (!sb) return;
    const { error } = await sb.auth.signOut();
    if (error) console.error("Logout error:", error);
}

/**
 * Otentikasi: Dapatkan User / Sesi Saat Ini
 */
async function getCurrentUser() {
    const sb = getSupabase();
    if (!sb) return null;
    const { data: { session }, error } = await sb.auth.getSession();
    if (error || !session) return null;
    return session.user;
}

/**
 * Data: Ambil Semua Proyek Portofolio
 */
async function fetchProjects() {
    const sb = getSupabase();
    if (!sb) return [];

    const { data, error } = await sb
        .from("projects")
        .select("*")
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Gagal mengambil proyek dari Supabase:", error);
        return [];
    }
    return data || [];
}

/**
 * Storage: Upload Gambar ke Bucket 'portfolio-images'
 * Mengembalikan Public URL gambar yang di-upload
 */
async function uploadProjectImage(file) {
    const sb = getSupabase();
    if (!sb) throw new Error("Kredensial Supabase belum diisi.");

    // Sanitasi nama file dan tambahkan timestamp unik
    const fileExt = file.name.split('.').pop();
    const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "_");
    const filePath = `projects/${Date.now()}_${cleanName}.${fileExt}`;

    const { data, error } = await sb.storage
        .from("portfolio-images")
        .upload(filePath, file, {
            cacheControl: "3600",
            upsert: false
        });

    if (error) throw error;

    // Dapatkan URL publik
    const { data: publicUrlData } = sb.storage
        .from("portfolio-images")
        .getPublicUrl(filePath);

    return publicUrlData.publicUrl;
}

/**
 * Data: Simpan Proyek Baru ke Tabel 'projects'
 */
async function createProject(projectData) {
    const sb = getSupabase();
    if (!sb) throw new Error("Kredensial Supabase belum diisi.");

    const { data, error } = await sb
        .from("projects")
        .insert([projectData])
        .select();

    if (error) throw error;
    return data;
}

/**
 * Data: Hapus Proyek Berdasarkan ID
 */
async function deleteProject(projectId) {
    const sb = getSupabase();
    if (!sb) throw new Error("Kredensial Supabase belum diisi.");

    const { error } = await sb
        .from("projects")
        .delete()
        .eq("id", projectId);

    if (error) throw error;
    return true;
}

// Ekspor ke window global untuk kemudahan penggunaan di HTML
window.PortfolioDB = {
    config: SUPABASE_CONFIG,
    isConfigured: isSupabaseConfigured,
    getSupabase: getSupabase,
    loginAdmin: loginAdmin,
    logoutAdmin: logoutAdmin,
    getCurrentUser: getCurrentUser,
    fetchProjects: fetchProjects,
    uploadProjectImage: uploadProjectImage,
    createProject: createProject,
    deleteProject: deleteProject
};
