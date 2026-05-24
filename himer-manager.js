const { spawn } = require('child_process');

const processes = [
    { name: 'SERVER', cmd: 'node', args: ['backend/himer-server.js'] },
    { name: 'DASHBOARD', cmd: 'node', args: ['frontend/himer-dashboard.js'] }
];

processes.forEach(p => {
    const proc = spawn(p.cmd, p.args);
    
    proc.stdout.on('data', (data) => console.log(`[${p.name}] ${data}`));
    proc.stderr.on('data', (data) => console.error(`[${p.name} ERROR] ${data}`));
    
    proc.on('close', (code) => {
        console.log(`[${p.name}] stopped with code ${code}. Restarting...`);
        // Logica de auto-restart (Beton)
        setTimeout(() => spawn(p.cmd, p.args), 5000);
    });
});

console.log("--- Himer Enterprise Neural Grid Initialized ---");