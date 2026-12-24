import express from 'express';
import docusignRouter from '../../server/docusign.js';

const app = express();
app.use(express.json());

// Monta el router tanto con prefijo como sin prefijo por si tus rutas internas ya incluyen /docusign
app.use('/api/docusign', docusignRouter);
app.use('/', docusignRouter);

export default app;
