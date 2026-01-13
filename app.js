const http = require('http');
const os = require('os');

const PORT = 3000;

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <html>
            <head>
                <title>Node Docker App</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        max-width: 800px;
                        margin: 50px auto;
                        padding: 20px;
                        background: #f0f0f0;
                    }
                    .card {
                        background: white;
                        padding: 20px;
                        border-radius: 8px;
                        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                        margin: 20px 0;
                    }
                    h1 { color: #333; }
                    .info { color: #666; }
                </style>
            </head>
            <body>
                <div class="card">
                    <h1>🚀 Node.js Docker App</h1>
                    <p class="info">Hostname: ${os.hostname()}</p>
                    <p class="info">Platform: ${os.platform()}</p>
                    <p class="info">Node Version: ${process.version}</p>
                    <p class="info">Request URL: ${req.url}</p>
                    <p class="info">Time: ${new Date().toLocaleString()}</p>
                </div>
            </body>
            </html>
        `);
    } else if (req.url === '/api/info') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            hostname: os.hostname(),
            platform: os.platform(),
            nodeVersion: process.version,
            uptime: process.uptime(),
            memory: process.memoryUsage()
        }));
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});