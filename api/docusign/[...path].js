import express from 'express';

const app = express();
app.use(express.json());

let routerPromise;

async function getDocusignRouter() {
  if (!routerPromise) {
    routerPromise = import('../../server/docusign.js').then(
      (mod) => mod?.default || mod?.router || mod
    );
  }
  return routerPromise;
}

app.use(async (req, res, next) => {
  try {
    const docusignRouter = await getDocusignRouter();
    return docusignRouter(req, res, next);
  } catch (err) {
    return next(err);
  }
});

export default app;
