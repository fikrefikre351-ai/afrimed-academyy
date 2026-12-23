
const SUPABASE_URL = "https://lojwjqpsrsnrggvsjjyt.supabase.co";

const SUPABASE_KEY = "sb_publishable_8nvieIrSQKh8GkJWZ0qHYg_8U2wX0at";

if (!window.supabase) {
  console.error("Supabase library failed to load.");
} else {
  window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );
}
