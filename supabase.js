
const SUPABASE_URL = "https://igtsvxnytysykspzwnvf.supabase.co";

const SUPABASE_KEY = "sb_publishable_uQCR8PfsaEfn-juhV77ezw_2sSZJxE9";

if (!window.supabase) {
  console.error("Supabase library failed to load.");
} else {
  window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );
}
