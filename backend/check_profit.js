const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('himer.db');

// Asigurăm structura tabelului înainte de interogare
db.serialize(() => {
    db.run("CREATE TABLE IF NOT EXISTS transactions (id INTEGER PRIMARY KEY, taskId TEXT, nodeId TEXT, value REAL, timestamp DATETIME DEFAULT CURRENT_TIMESTAMP)");

    db.get("SELECT SUM(value) as total FROM transactions", (err, row) => {
        if (err) {
            console.error("Eroare:", err.message);
        } else {
            console.log(`Profit total acumulat (60%): ${row.total || 0} unități.`);
        }
        db.close();
    });
});