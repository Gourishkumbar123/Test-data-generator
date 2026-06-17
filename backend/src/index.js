import express from 'express';
import cors from 'cors';
import textRoutes from './routes/textRoutes.js';
import personalRoutes from './routes/personalRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import addressRoutes from './routes/addressRoutes.js';
import financialRoutes from './routes/financialRoutes.js';
import governmentRoutes from './routes/governmentRoutes.js';
import companyRoutes from './routes/companyRoutes.js';
import fileRoutes from './routes/fileRoutes.js';
import imageRoutes from './routes/imageRoutes.js';
import audioRoutes from './routes/audioRoutes.js';
import videoRoutes from './routes/videoRoutes.js';
import apiPayloadRoutes from './routes/apiPayloadRoutes.js';
import databaseRoutes from './routes/databaseRoutes.js';
import edgeCaseRoutes from './routes/edgeCaseRoutes.js';
import performanceRoutes from './routes/performanceRoutes.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

app.use('/api/text', textRoutes);
app.use('/api/personal', personalRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/address', addressRoutes);
app.use('/api/financial', financialRoutes);
app.use('/api/government', governmentRoutes);
app.use('/api/company', companyRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/images', imageRoutes);
app.use('/api/audio', audioRoutes);
app.use('/api/video', videoRoutes);
app.use('/api/api-payload', apiPayloadRoutes);
app.use('/api/database', databaseRoutes);
app.use('/api/edge-case', edgeCaseRoutes);
app.use('/api/performance', performanceRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`QA Test Data Generator API running on port ${PORT}`);
});
