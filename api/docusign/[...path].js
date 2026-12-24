import express from 'express';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const rawMod = require('../../server/docusign.js');

const docusignRouter =
  rawMod?.default || rawMod?.router || rawMod;

const app = express();
app.use(express.json());

app.use('/api/docusign', docusignRouter);
app.use('/', docusignRouter);

export default app;
