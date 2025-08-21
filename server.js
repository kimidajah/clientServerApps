const http = require('http');

// Membuat server
const server = http.createServer((req, res) => {
    // Cek request method dan URL
    if (req.method === 'GET' && req.url === '/') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Hello Hilman');
    } else {
        res.statusCode = 404;
        res.end('Not Found');
    }
});

// Server berjalan di port 3000
const port = 3000;
server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});