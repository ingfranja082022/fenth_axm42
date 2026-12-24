import express from 'express';
import { registerDocuSignRoutes } from '../../server/docusign.js';

const app = express();
app.use(express.json());

registerDocuSignRoutes(app);

export default app;
