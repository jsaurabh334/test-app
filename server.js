const http = require('http');

const PORT = process.env.PORT || 3000;
const HOST = 'localhost';

const server = http.createServer((req, res) => {
  const { method, url } = req;

  console.log(`[${new Date().toISOString()}] ${method} ${url}`);

  // Set default response headers
  res.setHeader('Content-Type', 'application/json');

  // Basic routing
  if (url === '/' && method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      message: 'Welcome to the Node.js server!',
      status: 'running',
      timestamp: new Date().toISOString(),
    }));

  } else if (url === '/health' && method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: 'ok',
      uptime: process.uptime(),
    }));

  } else if (url === '/about' && method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      name: 'Basic Node Server',
      version: '1.0.0',
      description: 'A simple HTTP server built with Node.js core modules',
    }));

  } else {
    // 404 - Route not found
    res.writeHead(404);
    res.end(JSON.stringify({
      error: 'Not Found',
      message: `Route ${method} ${url} not found`,
    }));
  }
});

server.listen(PORT, HOST, () => {
  console.log(`\n🚀 Server is running at http://${HOST}:${PORT}`);
  console.log('Available routes:');
  console.log('  GET /        → Welcome message');
  console.log('  GET /health  → Health check');
  console.log('  GET /about   → Server info');
  console.log('\nPress Ctrl+C to stop the server.\n');
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server gracefully...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});
