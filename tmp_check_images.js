import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

const envContent = fs.readFileSync(path.resolve(process.cwd(), '.env'), 'utf-8');
const getEnv = (key) => envContent.split('\n').find(l => l.startsWith(key))?.split('=')[1]?.trim()?.replace(/["']/g, '');

const supabaseUrl = getEnv('VITE_SUPABASE_URL');
const supabaseKey = getEnv('VITE_SUPABASE_ANON_KEY');

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing SUPABASE credentials");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function fixImages() {
  const { data: products, error } = await supabase.from('products').select('id, title, images');
  if (error) {
    console.error("Error fetching products:", error);
    return;
  }

  let count = 0;
  for (const product of products) {
    let images = product.images;
    let modified = false;

    // Check if images is a string instead of array (double encoded JSON)
    if (typeof images === 'string') {
      try {
        images = JSON.parse(images);
        modified = true;
      } catch (e) {
        images = [images];
        modified = true;
      }
    }

    // Check if empty or null
    if (!images || images.length === 0 || !images[0]) {
      images = ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'];
      modified = true;
    }

    // Check if the array contains a stringified array
    if (Array.isArray(images) && typeof images[0] === 'string' && images[0].startsWith('[')) {
        try {
            images = JSON.parse(images[0]);
            modified = true;
        } catch(e) {
            // ignore
        }
    }

    if (modified) {
      console.log(`Fixing images for product: ${product.title} ->`, images);
      const { error: updateError } = await supabase.from('products').update({ images }).eq('id', product.id);
      if (updateError) {
        console.error(`Failed to update ${product.id}:`, updateError);
      } else {
        count++;
      }
    }
  }

  console.log(`Fixed ${count} products.`);
}

fixImages();
