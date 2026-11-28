import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function databaseApiPlugin() {
  const dbFile = path.resolve(__dirname, 'data/economy.json');

  return {
    name: 'database-api-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        // Handle GET /api/state
        if (req.url === '/api/state' && req.method === 'GET') {
          try {
            if (!fs.existsSync(dbFile)) {
              fs.mkdirSync(path.dirname(dbFile), { recursive: true });
            }
            const data = fs.readFileSync(dbFile, 'utf-8');
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Cache-Control', 'no-store');
            res.end(data);
            return;
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: err.message }));
            return;
          }
        }

        // Handle POST /api/state
        if (req.url === '/api/state' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body);
              fs.mkdirSync(path.dirname(dbFile), { recursive: true });
              fs.writeFileSync(dbFile, JSON.stringify(parsed, null, 2), 'utf-8');
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, timestamp: Date.now() }));
            } catch (err) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: err.message }));
            }
          });
          return;
        }

        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), databaseApiPlugin()]
});
