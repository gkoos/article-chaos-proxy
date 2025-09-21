// Programmatically start Next.js and Chaos Proxy in one process (no child processes)
const next = require('next');
const http = require('http');
const { startServer } = require('chaos-proxy/dist/index.js');

const NEXT_PORT = 3000;
const CHAOS_PORT = 8080;


// Set env var for Next.js to use the proxy
process.env.NEXT_PUBLIC_BASE_API_URL = `http://localhost:${CHAOS_PORT}/api`;

// Start Next.js (production mode)
const app = next({ dev: false, port: NEXT_PORT });
const handle = app.getRequestHandler();

app.prepare()
  .then(() => {
    http.createServer((req, res) => handle(req, res)).listen(NEXT_PORT, (err) => {
      if (err) {
        console.error('Failed to start Next.js:', err);
        process.exit(1);
      }
      console.log(`Next.js ready on http://localhost:${NEXT_PORT}`);

      // Start Chaos Proxy programmatically
      startServer({
        port: CHAOS_PORT,
        target: `http://localhost:${NEXT_PORT}`,
        global: [
          { latency: { ms: 2000 } },
          { cors: {} }
        ]
      }, { verbose: true });

      console.log(`Chaos Proxy ready on http://localhost:${CHAOS_PORT}`);

      // Keep the process alive
      setInterval(() => {}, 1000 * 60 * 60);
    });
  })
  .catch((err) => {
    console.error('Error preparing Next.js app:', err);
    process.exit(1);
  });