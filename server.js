const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const ocidRoutes = require('./routes/ocidRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


const allowedOrigins = [
  process.env.FRONTEND_DOMAIN || 'http://localhost:3000'
];



app.use(cors({
  origin: process.env.FRONTEND_DOMAIN,
  credentials: true
}));
app.use(bodyParser.json());

app.use('/api/ocid', ocidRoutes);

app.get('/', (req, res) => {
  res.send('OCID Backend is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
