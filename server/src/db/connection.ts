
import { createClient } from "@supabase/supabase-js";
import pg from "pg";

export const db = new pg.Pool({
	host: process.env.SUPABASE_HOST || "localhost",
	port: Number.parseInt(process.env.SUPABASE_PORT || "5432", 10),
	database: process.env.SUPABASE_DATABASE || "postgres",
	user: process.env.SUPABASE_USER || "postgres",
	password: process.env.SUPABASE_PASSWORD || "password",
});

const supabaseUrl = process.env.SUPABASE_URL || "https://your-supabase-url.supabase.co";
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || "your-anon-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
