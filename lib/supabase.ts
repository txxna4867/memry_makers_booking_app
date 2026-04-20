import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://ntseyeldcyxtqguxbgls.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50c2V5ZWxkY3l4dHFndXhiZ2xzIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NjY5NTA2MywiZXhwIjoyMDkyMjcxMDYzfQ.nUcS091_9Yr_VGiCZ-C3kgDNZT3b_fo-DBKgLv2T-_A",
);
