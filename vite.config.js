import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { createCleanState } from './src/utils/defaultState.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Serves GET/POST /api/state backed by data/economy.json in both dev and preview servers.
 */
function createDatabaseMiddleware(dbFile) {
  return (req, res, next) => {
    const pathname = req.url?.split('?')[0];

    if (pathname === '/api/state' && req.method === 'GET') {
      try {
        if (!fs.existsSync(dbFile)) {
          fs.mkdirSync(path.dirname(dbFile), { recursive: true });
          fs.writeFileSync(dbFile, JSON.stringify(createCleanState(), null, 2), 'utf-8');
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

    if (pathname === '/api/state' && req.method === 'POST') {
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
  };
}

function databaseApiPlugin() {
  const dbFile = path.resolve(__dirname, 'data/economy.json');
  const middleware = createDatabaseMiddleware(dbFile);

  return {
    name: 'database-api-plugin',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    }
  };
}

export default defineConfig({
  plugins: [react(), databaseApiPlugin()]
});
