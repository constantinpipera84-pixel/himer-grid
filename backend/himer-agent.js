const WebSocket = require('ws');
const os = require('os');

// --- CONFIGURARE ---
const WS_URL = process.env.WS_URL || 'ws://localhost:8080';
const CPU_THRESHOLD = 0.5; // Pragul de încărcare CPU pentru standby
const CHECK_INTERVAL = 5000; // 5 secunde

const messages = {
    en: {
        nodeConnected: "Node connected. Active nodes:",
        taskProcessing: "Processing task:",
        taskSuccess: "Success:",
        busy: "System busy, ignoring task.",
        userDetected: "User detected. Himer entering standby...",
        systemFree: "System free. Himer back in network.",
        agentActive: "Himer Agent active. Ready for computation."
    },
    ro: {
        nodeConnected: "Nod conectat. Noduri active:",
        taskProcessing: "Procesez task-ul:",
        taskSuccess: "Succes:",
        busy: "Sistem ocupat, am ignorat task-ul.",
        userDetected: "Utilizator detectat. Himer intră în standby...",
        systemFree: "Sistem liber. Himer a revenit în rețea.",
        agentActive: "Agent Himer activ. Gata de calcul."
    }
};

const lang = process.env.LANG_CODE || 'en';
const t = (key) => messages[lang][key] || messages['en'][key];

let isWorking = true;
let ws;

function connect() {
    ws = new WebSocket(WS_URL);

    ws.on('open', () => {
        console.log(t('agentActive'));
    });

    ws.on('message', (data) => {
        try {
            const message = JSON.parse(data);
            
            if (message.type === 'TASK') {
                if (isWorking) {
                    console.log(t('taskProcessing'), message.taskId);
                    
                    // Simulăm procesarea intensivă
                    setTimeout(() => {
                        const result = `${t('taskSuccess')} ${message.task}`;
                        ws.send(JSON.stringify({ 
                            type: 'RESULT', 
                            taskId: message.taskId, 
                            payload: result 
                        }));
                    }, 3000);
                } else {
                    console.log(t('busy'));
                }
            }
        } catch (e) {
            console.error("Error parsing message:", e.message);
        }
    });

    ws.on('error', (err) => {
        console.error("Socket error:", err.message);
    });

    ws.on('close', () => {
        console.log("Connection lost. Retrying in 5s...");
        setTimeout(connect, 5000);
    });
}

// Monitorizare resurse pentru a nu perturba utilizatorul
setInterval(() => {
    const cpuLoad = os.loadavg()[0] / os.cpus().length;
    if (cpuLoad > CPU_THRESHOLD && isWorking) {
        console.log(t('userDetected'));
        isWorking = false;
    } else if (cpuLoad <= CPU_THRESHOLD && !isWorking) {
        console.log(t('systemFree'));
        isWorking = true;
    }
}, CHECK_INTERVAL);

// Start
connect();