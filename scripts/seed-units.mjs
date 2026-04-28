import { createClient } from '@supabase/supabase-js';


const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing SUPABASE URL or KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const unitsToSeed = [
  { name: 'Minor Injuries Unit (MIU)' },
  { name: 'Outpatients Department (OPD)' },
  { name: 'Endoscopy Unit' },
  { name: 'Day Care / Surgical Unit' },
  { name: 'Step Down Unit (SDU)' }
];

async function seedUnits() {
  console.log("Seeding units...");
  for (const unit of unitsToSeed) {
    const { data, error } = await supabase.from('units').upsert(unit, { onConflict: 'name' }).select();
    if (error) {
      console.error(`Error inserting ${unit.name}:`, error.message);
    } else {
      console.log(`Successfully seeded: ${unit.name} (${data[0].id})`);
    }
  }
  console.log("Done.");
}

seedUnits();
