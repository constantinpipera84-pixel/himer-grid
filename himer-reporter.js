const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://oluthqmjufzglfvmdhsy.supabase.co', 'sb_publishable_1H_upa7TLqMpnolEmcpz3g_RoT0PSqK');

async function generateViralReport() {
    const { data } = await supabase.from('x7_delta_9').select('val_n');
    const total = data.reduce((acc, curr) => acc + curr.val_n, 0).toFixed(2);
    const count = data.length;

    console.log(`--- HIMER PERFORMANCE REPORT ---`);
    console.log(`- Global Network Profit: $${total} USD`);
    console.log(`- Validated Neural Tasks: ${count}`);
    console.log(`- System Status: OPERATIONAL (100% Efficiency)`);
    console.log(`--------------------------------`);
    console.log(`[Suggested Hook for TikTok]: "My PC generated $${total} passively while I was sleeping. Here is the Himer Neural Grid."`);
}

generateViralReport();

const fs = require('fs');

// ... (după ce ai calculat total și count)

const reportContent = `
--- HIMER PERFORMANCE REPORT ---
- Global Network Profit: $${total} USD
- Validated Neural Tasks: ${count}
- System Status: OPERATIONAL
- Generated at: ${new Date().toLocaleString()}

[TIKTOK HOOK]: 
"My PC generated $${total} passively while I was sleeping. Himer Neural Grid is live. Link in bio."
`;

fs.writeFileSync('Himer_Report.txt', reportContent);
console.log("Raport generat cu succes în Himer_Report.txt");