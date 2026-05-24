const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('URL_SUPABASE', 'KEY_SUPABASE');

async function test() {
    const { data, error } = await supabase.from('x7_delta_9').select('*');
    if (error) console.log("Eroare:", error);
    else console.log("Date primite din Cloud:", data);
}
test();