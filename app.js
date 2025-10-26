const express = require('express');
const cors = require('cors');
const pagosRoutes = require('./routes/pagos');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/pagos', pagosRoutes);

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => console.log(`Pagos backend corriendo en puerto ${PORT}`));
