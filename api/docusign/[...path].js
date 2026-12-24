import express from 'express';

const app = express();
app.use(express.json());

let routesRegistered = false;
let registerPromise = null;

async function ensureRoutes() {
  if (routesRegistered) return;
  if (!registerPromise) {
    registerPromise = import('../../server/docusign.js').then(({ registerDocuSignRoutes }) => {
      registerDocuSignRoutes(app);
      routesRegistered = true;
    });
  }
  await registerPromise;
}

export default async function handler(req, res) {
  try {
    await ensureRoutes();
    return app(req, res);
  } catch (err) {
    console.error('DocuSign wrapper error:', err);
    return res.status(500).json({ error: err?.message || 'Error interno en DocuSign' });
  }
}
