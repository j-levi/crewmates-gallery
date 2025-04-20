import { createClient } from '@supabase/supabase-js';

const URL = 'https://kzppcnghlxakhawafonw.supabase.co'; // Make sure this is wrapped in quotes
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt6cHBjbmdobHhha2hhd2Fmb253Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDUwOTE1NTEsImV4cCI6MjA2MDY2NzU1MX0.-EbvEKSCoyhTBIDxxVDIoh8Au0IfZO0JVaNT11dkQMk'; // Make sure this is wrapped in quotes

export const supabase = createClient(URL, API_KEY);
