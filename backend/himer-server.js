const WebSocket = require('ws');
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient('https://oluthqmjufzglfvmdhsy.supabase.co', 'sb_publishable_1H_upa7TLqMpnolEmcpz3g_RoT0PSqK');
const wss = new WebSocket.Server({ port: 8080 });

const grid = {
    nodes: new Map(), // ID -> {socket, status, load}
    queue: [],        // Task-uri în așteptare
    results: new Map() // TaskId -> {responses: [], status}
};

wss.on('connection', (ws) => {
    const nodeId = 'node_' + Math.random().toString(36).substring(7);
    grid.nodes.set(nodeId, { ws, status: 'IDLE' });
    console.log(`[GRID] Node ${nodeId} joined. Total: ${grid.nodes.size}`);

    ws.on('message', (msg) => {
        const data = JSON.parse(msg);
        if (data.type === 'RESULT') {
            processConsensus(data.taskId, data.payload, nodeId);
        }
    });

    ws.on('close', () => { grid.nodes.delete(nodeId); });
});

// Distribuie task-uri către nodurile libere (1 task la fiecare 5 secunde)
setInterval(() => {
    if (grid.nodes.size > 0) {
        const taskId = 'task_' + Math.random().toString(36).substring(7);
        const task = { type: 'COMPUTE', taskId, payload: Math.floor(Math.random() * 1000) };
        
        grid.nodes.forEach((node, id) => {
            if (node.status === 'IDLE') {
                node.ws.send(JSON.stringify(task));
                node.status = 'BUSY';
            }
        });
    }
}, 5000);

async function processConsensus(taskId, payload, nodeId) {
    const node = grid.nodes.get(nodeId);
    if (node) node.status = 'IDLE';

    // Salvare directă în Supabase pentru vizibilitate
    await supabase.from('x7_delta_9').insert([{ tk_code: taskId, nd_id: nodeId, val_n: payload }]);
    console.log(`[GRID] Task ${taskId} processed by ${nodeId}`);
}