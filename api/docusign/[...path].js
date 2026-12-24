import express from 'express';

const app = express();
app.use(express.json());

const ready = import('../../server/docusign.js').then(({ registerDocuSignRoutes }) => {
  registerDocuSignRoutes(app);
});

export default async function handler(req, res) {
  await ready;
  return app(req, res);
}
