import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

const envContent = fs.readFileSync(path.resolve(process.cwd(), '.env'), 'utf-8');
const getEnv = (key) => envContent.split('\n').find(l => l.startsWith(key))?.split('=')[1]?.trim()?.replace(/["']/g, '');

const supabaseUrl = getEnv('VITE_SUPABASE_URL');
const supabaseKey = getEnv('VITE_SUPABASE_ANON_KEY');

const supabase = createClient(supabaseUrl, supabaseKey);

async function runDiagnostics() {
  console.log("--- Checking Qfix Providers ---");
  const { data: qfix, error: qError } = await supabase.from('qfix_providers').select('*');
  if (qError) console.error(qError);
  else console.log(JSON.stringify(qfix, null, 2));

  console.log("\n--- Checking Products with Missing Images ---");
  const { data: products, error: pError } = await supabase.from('products').select('id, title, images');
  if (pError) console.error(pError);
  else {
    for (const p of products) {
      if (!p.images || !Array.isArray(p.images) || p.images.length === 0 || p.images[0] === "" || p.images[0] === "https://via.placeholder.com/300") {
        console.log(`Product "${p.title}" has bad image:`, p.images);
        
        // Suggest a fix based on category or title
        let newImage = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'; // default
        if (p.title.toLowerCase().includes('honey')) newImage = 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80';
        if (p.title.toLowerCase().includes('oil')) newImage = 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&q=80';
        if (p.title.toLowerCase().includes('shirt') || p.title.toLowerCase().includes('jacket')) newImage = 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80';
        if (p.title.toLowerCase().includes('camera')) newImage = 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80';
        if (p.title.toLowerCase().includes('earbuds')) newImage = 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80';
        
        console.log(`Updating ${p.title} with ${newImage}`);
        await supabase.from('products').update({ images: [newImage] }).eq('id', p.id);
      }
    }
  }
}

runDiagnostics();
