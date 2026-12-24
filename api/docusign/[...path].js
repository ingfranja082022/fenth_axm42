import express from 'express';

const app = express();
app.use(express.json());

let initializedPromise;

async function ensureRoutesRegistered() {
  if (!initializedPromise) {
    initializedPromise = import('../../server/docusign.js').then((mod) => {
      if (typeof mod?.registerDocuSignRoutes === 'function') {
        mod.registerDocuSignRoutes(app);
        return true;
      }
      throw new Error('No se encontró registerDocuSignRoutes en server/docusign.js');
    });
  }
  return initializedPromise;
}

app.use(async (req, res, next) => {
  try {
    await ensureRoutesRegistered();
    return next();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

export default app;
