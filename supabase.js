import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://newyvnszbzwodxgpvvbs.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ld3l2bnN6Ynp3b2R4Z3B2dmJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxNjI0NzQsImV4cCI6MjA3MDczODQ3NH0.vCVN57D7hWSYNFPkmbhGzmaAhlMbsWjYHMKDZiNdLnQ";

export const supabase = createClient(supabaseUrl, supabaseKey);