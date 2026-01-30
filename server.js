const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
let clients = [];

// Simulate server metrics
function generateMetrics() {
    return {
        cpu: Math.floor(Math.random() * 100),
        memory: Math.floor(Math.random() * 2048),
        connections: clients.length
    };
}

const server = http.createServer((req, res) => {
    // Serve the HTML file
    if (req.url === '/' || req.url === '/index.html') {
        fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Error loading page');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    }
    // SSE endpoint
    else if (req.url === '/events') {
        // Set headers for SSE
        res.writeHead(200, {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive',
            'Access-Control-Allow-Origin': '*'
        });

        // Add client to the list
        clients.push(res);
        console.log(`Client connected. Total clients: ${clients.length}`);

        // Send initial data
        const initialData = `data: ${JSON.stringify(generateMetrics())}\n\n`;
        res.write(initialData);

        // Remove client on disconnect
        req.on('close', () => {
            clients = clients.filter(client => client !== res);
            console.log(`Client disconnected. Total clients: ${clients.length}`);
        });
    }
    else {
        res.writeHead(404);
        res.end('Not found');
    }
});

// Broadcast metrics to all clients every 2 seconds
setInterval(() => {
    const metrics = generateMetrics();
    const data = `data: ${JSON.stringify(metrics)}\n\n`;
    
    clients.forEach(client => {
        client.write(data);
    });
    
    if (clients.length > 0) {
        console.log(`Broadcasting to ${clients.length} client(s):`, metrics);
    }
}, 2000);

server.listen(PORT, () => {
    console.log(`\n🚀 Server running at http://localhost:${PORT}`);
    console.log(`📊 Open your browser to see live server metrics!\n`);
});
