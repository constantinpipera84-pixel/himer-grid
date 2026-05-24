const blessed = require('blessed');
const contrib = require('blessed-contrib');
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient('https://oluthqmjufzglfvmdhsy.supabase.co', 'sb_publishable_1H_upa7TLqMpnolEmcpz3g_RoT0PSqK');

const screen = blessed.screen();
const grid = new contrib.grid({rows: 12, cols: 12, screen: screen});

const table = grid.set(0, 0, 4, 12, contrib.table, {
    keys: true,
    label: 'Statistici Profit Himer (Cloud)',
    columnWidth: [20, 20]
});

const log = grid.set(4, 0, 8, 12, contrib.log, {
    label: 'Live Network Activity',
    fg: "green"
});

async function refreshData() {
    const { data, error } = await supabase.from('x7_delta_9').select('val_n');
    if (!error) {
        const total = data.reduce((acc, curr) => acc + curr.val_n, 0);
        
        table.setData({
            headers: ['Indicator', 'Valoare'],
            data: [['Profit Total', total.toFixed(2) + ' unități']]
        });
        
        log.log('Sincronizare Cloud OK. Total: ' + total.toFixed(2));
        screen.render();
    }
}

screen.key(['escape', 'q', 'C-c'], () => process.exit(0));

setInterval(refreshData, 5000);
refreshData();

screen.render();