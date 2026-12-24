import express from 'express';

const app = express();
app.use(express.json());

let targetPromise;

async function resolveTarget() {
  if (!targetPromise) {
    targetPromise = import('../../server/docusign.js').then((mod) => {
      const candidate =
        mod?.default ||
        mod?.router ||
        mod?.docusignRouter ||
        mod?.app ||
        mod;

      if (typeof candidate === 'function') {
        return candidate;
      }

      throw new Error(
        `server/docusign.js no exportó una función/router válido. Keys: ${Object.keys(mod || {}).join(', ')}`
      );
    });
  }
  return targetPromise;
}

app.use(async (req, res, next) => {
  try {
    const target = await resolveTarget();
    return target(req, res, next);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

export default app;
