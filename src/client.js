import { createClient } from '@supabase/supabase-js';
const URL = 'https://ozqmdsbzntkhkrwnhsqs.supabase.co';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96cW1kc2J6bnRraGtyd25oc3FzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxOTAzMDEsImV4cCI6MjA3MDc2NjMwMX0.e5vbUMdfOOAulRmVH3X0RoebFhc4gWHKiVT04YgEPYs';


export const supabase = createClient(URL, API_KEY);